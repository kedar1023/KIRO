import { Application, ApplicationStatus } from '../models/types';

interface ApplicationListProps {
  applications: Application[];
  onStatusChange: (id: string, status: ApplicationStatus) => void;
  onDelete: (id: string) => void;
  onViewDetails: (id: string) => void;
}

export function ApplicationList({
  applications,
  onStatusChange,
  onDelete,
  onViewDetails,
}: ApplicationListProps) {
  if (applications.length === 0) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center', color: '#666' }}>
        No applications yet. Add your first job application above!
      </div>
    );
  }

  return (
    <div style={{ padding: '1rem' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #ddd', textAlign: 'left' }}>
            <th style={{ padding: '0.75rem' }}>Company</th>
            <th style={{ padding: '0.75rem' }}>Position</th>
            <th style={{ padding: '0.75rem' }}>Date Applied</th>
            <th style={{ padding: '0.75rem' }}>Status</th>
            <th style={{ padding: '0.75rem' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {applications.map(app => (
            <tr key={app.id} style={{ borderBottom: '1px solid #eee' }}>
              <td style={{ padding: '0.75rem' }}>{app.companyName}</td>
              <td style={{ padding: '0.75rem' }}>{app.positionTitle}</td>
              <td style={{ padding: '0.75rem' }}>
                {app.applicationDate.toLocaleDateString()}
              </td>
              <td style={{ padding: '0.75rem' }}>
                <select
                  value={app.status}
                  onChange={e => onStatusChange(app.id, e.target.value as ApplicationStatus)}
                  style={{
                    padding: '0.25rem 0.5rem',
                    borderRadius: '4px',
                    border: '1px solid #ddd',
                  }}
                >
                  {Object.values(ApplicationStatus).map(status => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </td>
              <td style={{ padding: '0.75rem' }}>
                <button
                  onClick={() => onViewDetails(app.id)}
                  style={{
                    padding: '0.25rem 0.75rem',
                    marginRight: '0.5rem',
                    borderRadius: '4px',
                    border: '1px solid #007bff',
                    background: '#007bff',
                    color: 'white',
                    cursor: 'pointer',
                  }}
                >
                  View
                </button>
                <button
                  onClick={() => onDelete(app.id)}
                  style={{
                    padding: '0.25rem 0.75rem',
                    borderRadius: '4px',
                    border: '1px solid #dc3545',
                    background: '#dc3545',
                    color: 'white',
                    cursor: 'pointer',
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
