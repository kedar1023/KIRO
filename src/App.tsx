import { useState, useEffect } from 'react';
import { ApplicationService } from './services/ApplicationService';
import { CompanyService } from './services/CompanyService';
import { ApplicationRepository } from './repositories/ApplicationRepository';
import { CompanyRepository } from './repositories/CompanyRepository';
import { SessionStorageAdapter } from './storage/StorageAdapter';
import { ApplicationList } from './components/ApplicationList';
import { ApplicationForm } from './components/ApplicationForm';
import { Application, ApplicationStatus, SearchFilters } from './models/types';

// Initialize services
const storageAdapter = new SessionStorageAdapter();
const applicationRepository = new ApplicationRepository(storageAdapter);
const companyRepository = new CompanyRepository(storageAdapter);
const applicationService = new ApplicationService(applicationRepository);
const companyService = new CompanyService(companyRepository, applicationRepository);

function App() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [error, setError] = useState<string>('');
  const [searchCompany, setSearchCompany] = useState('');
  const [filterStatus, setFilterStatus] = useState<ApplicationStatus | ''>('');

  // Load applications on mount and when they change
  useEffect(() => {
    loadApplications();
  }, [searchCompany, filterStatus]);

  const loadApplications = () => {
    const filters: SearchFilters = {};
    if (searchCompany) filters.companyName = searchCompany;
    if (filterStatus) filters.status = filterStatus;

    const apps = searchCompany || filterStatus
      ? applicationService.searchApplications(filters)
      : applicationService.getAllApplications();
    setApplications(apps);
  };

  const handleAddApplication = (data: {
    companyName: string;
    positionTitle: string;
    applicationDate: Date;
  }) => {
    const result = applicationService.createApplication(data);
    if (result.success) {
      setError('');
      loadApplications();
    } else {
      setError(result.error.message);
    }
  };

  const handleStatusChange = (id: string, status: ApplicationStatus) => {
    applicationService.updateApplicationStatus(id, status);
    loadApplications();
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this application?')) {
      applicationService.deleteApplication(id);
      loadApplications();
    }
  };

  const handleViewDetails = (id: string) => {
    const result = applicationService.getApplication(id);
    if (result.success) {
      const app = result.value;
      alert(
        `Application Details:\n\n` +
        `Company: ${app.companyName}\n` +
        `Position: ${app.positionTitle}\n` +
        `Status: ${app.status}\n` +
        `Applied: ${app.applicationDate.toLocaleDateString()}\n` +
        `Notes: ${app.notes.length} note(s)`
      );
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f5f5f5' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
        <h1 style={{ marginBottom: '2rem', color: '#333' }}>
          Job Application Tracker
        </h1>

        <ApplicationForm onSubmit={handleAddApplication} error={error} />

        <div
          style={{
            background: 'white',
            borderRadius: '8px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            padding: '1.5rem',
            marginBottom: '2rem',
          }}
        >
          <h2 style={{ marginBottom: '1rem' }}>Filter Applications</h2>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <div style={{ flex: '1', minWidth: '200px' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
                Search by Company
              </label>
              <input
                type="text"
                value={searchCompany}
                onChange={e => setSearchCompany(e.target.value)}
                placeholder="Enter company name..."
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  borderRadius: '4px',
                  border: '1px solid #ddd',
                  fontSize: '1rem',
                }}
              />
            </div>
            <div style={{ flex: '1', minWidth: '200px' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
                Filter by Status
              </label>
              <select
                value={filterStatus}
                onChange={e => setFilterStatus(e.target.value as ApplicationStatus | '')}
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  borderRadius: '4px',
                  border: '1px solid #ddd',
                  fontSize: '1rem',
                }}
              >
                <option value="">All Statuses</option>
                {Object.values(ApplicationStatus).map(status => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-end' }}>
              <button
                onClick={() => {
                  setSearchCompany('');
                  setFilterStatus('');
                }}
                style={{
                  padding: '0.5rem 1rem',
                  background: '#6c757d',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                }}
              >
                Clear Filters
              </button>
            </div>
          </div>
        </div>

        <div
          style={{
            background: 'white',
            borderRadius: '8px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          }}
        >
          <h2 style={{ padding: '1.5rem 1.5rem 0.5rem', margin: 0 }}>
            Your Applications ({applications.length})
          </h2>
          <ApplicationList
            applications={applications}
            onStatusChange={handleStatusChange}
            onDelete={handleDelete}
            onViewDetails={handleViewDetails}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
