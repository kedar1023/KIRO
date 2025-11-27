import { useState } from 'react';

interface ApplicationFormProps {
  onSubmit: (data: { companyName: string; positionTitle: string; applicationDate: Date }) => void;
  error?: string;
}

export function ApplicationForm({ onSubmit, error }: ApplicationFormProps) {
  const [companyName, setCompanyName] = useState('');
  const [positionTitle, setPositionTitle] = useState('');
  const [applicationDate, setApplicationDate] = useState(
    new Date().toISOString().split('T')[0]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      companyName,
      positionTitle,
      applicationDate: new Date(applicationDate),
    });
    // Reset form
    setCompanyName('');
    setPositionTitle('');
    setApplicationDate(new Date().toISOString().split('T')[0]);
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        padding: '1.5rem',
        background: 'white',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        marginBottom: '2rem',
      }}
    >
      <h2 style={{ marginBottom: '1rem' }}>Add New Application</h2>
      
      {error && (
        <div
          style={{
            padding: '0.75rem',
            marginBottom: '1rem',
            background: '#f8d7da',
            color: '#721c24',
            borderRadius: '4px',
            border: '1px solid #f5c6cb',
          }}
        >
          {error}
        </div>
      )}

      <div style={{ marginBottom: '1rem' }}>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
          Company Name *
        </label>
        <input
          type="text"
          value={companyName}
          onChange={e => setCompanyName(e.target.value)}
          required
          style={{
            width: '100%',
            padding: '0.5rem',
            borderRadius: '4px',
            border: '1px solid #ddd',
            fontSize: '1rem',
          }}
        />
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
          Position Title *
        </label>
        <input
          type="text"
          value={positionTitle}
          onChange={e => setPositionTitle(e.target.value)}
          required
          style={{
            width: '100%',
            padding: '0.5rem',
            borderRadius: '4px',
            border: '1px solid #ddd',
            fontSize: '1rem',
          }}
        />
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
          Application Date *
        </label>
        <input
          type="date"
          value={applicationDate}
          onChange={e => setApplicationDate(e.target.value)}
          required
          style={{
            width: '100%',
            padding: '0.5rem',
            borderRadius: '4px',
            border: '1px solid #ddd',
            fontSize: '1rem',
          }}
        />
      </div>

      <button
        type="submit"
        style={{
          padding: '0.75rem 1.5rem',
          background: '#28a745',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          fontSize: '1rem',
          cursor: 'pointer',
          fontWeight: '500',
        }}
      >
        Add Application
      </button>
    </form>
  );
}
