'use client';

import { useState } from 'react';
import { api } from '../lib/api';
import type { Cadence } from '../types';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'cadence' | 'enrollment' | 'monitor'>('cadence');

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>📧 Email Cadence Management</h1>

      <div style={{ marginBottom: '20px', borderBottom: '2px solid #ddd' }}>
        <button
          onClick={() => setActiveTab('cadence')}
          style={{
            padding: '10px 20px',
            marginRight: '10px',
            border: 'none',
            borderBottom: activeTab === 'cadence' ? '3px solid #0070f3' : 'none',
            background: 'none',
            cursor: 'pointer',
            fontWeight: activeTab === 'cadence' ? 'bold' : 'normal',
          }}
        >
          Create Cadence
        </button>
        <button
          onClick={() => setActiveTab('enrollment')}
          style={{
            padding: '10px 20px',
            marginRight: '10px',
            border: 'none',
            borderBottom: activeTab === 'enrollment' ? '3px solid #0070f3' : 'none',
            background: 'none',
            cursor: 'pointer',
            fontWeight: activeTab === 'enrollment' ? 'bold' : 'normal',
          }}
        >
          Start Enrollment
        </button>
        <button
          onClick={() => setActiveTab('monitor')}
          style={{
            padding: '10px 20px',
            border: 'none',
            borderBottom: activeTab === 'monitor' ? '3px solid #0070f3' : 'none',
            background: 'none',
            cursor: 'pointer',
            fontWeight: activeTab === 'monitor' ? 'bold' : 'normal',
          }}
        >
          Monitor Workflow
        </button>
      </div>

      {activeTab === 'cadence' && <CadenceTab />}
      {activeTab === 'enrollment' && <EnrollmentTab />}
      {activeTab === 'monitor' && <MonitorTab />}
    </div>
  );
}

function CadenceTab() {
  const [cadenceName, setCadenceName] = useState('');
  const [cadenceJson, setCadenceJson] = useState(`[
  {
    "id": "1",
    "type": "SEND_EMAIL",
    "subject": "Welcome",
    "body": "Hello there"
  },
  {
    "id": "2",
    "type": "WAIT",
    "seconds": 10
  },
  {
    "id": "3",
    "type": "SEND_EMAIL",
    "subject": "Follow up",
    "body": "Checking in"
  }
]`);
  const [createdCadence, setCreatedCadence] = useState<Cadence | null>(null);
  const [error, setError] = useState('');

  const handleCreate = async () => {
    try {
      setError('');
      const steps = JSON.parse(cadenceJson);
      const result = await api.createCadence(cadenceName, steps);
      setCreatedCadence(result);
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h2>Create Email Cadence</h2>

      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
          Cadence Name:
        </label>
        <input
          type="text"
          value={cadenceName}
          onChange={(e) => setCadenceName(e.target.value)}
          placeholder="e.g., Welcome Flow"
          style={{ width: '100%', padding: '8px', fontSize: '14px', border: '1px solid #ddd' }}
        />
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
          Steps (JSON):
        </label>
        <textarea
          value={cadenceJson}
          onChange={(e) => setCadenceJson(e.target.value)}
          rows={15}
          style={{
            width: '100%',
            padding: '8px',
            fontSize: '14px',
            fontFamily: 'monospace',
            border: '1px solid #ddd',
          }}
        />
      </div>

      <button
        onClick={handleCreate}
        style={{
          padding: '10px 20px',
          backgroundColor: '#0070f3',
          color: 'white',
          border: 'none',
          cursor: 'pointer',
          fontSize: '16px',
        }}
      >
        Create Cadence
      </button>

      {error && (
        <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#ffebee', color: '#c62828' }}>
          Error: {error}
        </div>
      )}

      {createdCadence && (
        <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#e8f5e9', border: '1px solid #4caf50' }}>
          <h3>✅ Cadence Created!</h3>
          <p><strong>ID:</strong> {createdCadence.id}</p>
          <p><strong>Name:</strong> {createdCadence.name}</p>
          <p><strong>Steps:</strong> {createdCadence.steps.length}</p>
          <p style={{ fontSize: '12px', color: '#666' }}>
            Use this ID to create an enrollment in the "Start Enrollment" tab.
          </p>
        </div>
      )}
    </div>
  );
}

function EnrollmentTab() {
  const [cadenceId, setCadenceId] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [enrollment, setEnrollment] = useState<any>(null);
  const [error, setError] = useState('');

  const handleEnroll = async () => {
    try {
      setError('');
      const result = await api.createEnrollment(cadenceId, contactEmail);
      setEnrollment(result);
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h2>Start Enrollment</h2>

      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
          Cadence ID:
        </label>
        <input
          type="text"
          value={cadenceId}
          onChange={(e) => setCadenceId(e.target.value)}
          placeholder="e.g., cad_1"
          style={{ width: '100%', padding: '8px', fontSize: '14px', border: '1px solid #ddd' }}
        />
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
          Contact Email:
        </label>
        <input
          type="email"
          value={contactEmail}
          onChange={(e) => setContactEmail(e.target.value)}
          placeholder="e.g., user@example.com"
          style={{ width: '100%', padding: '8px', fontSize: '14px', border: '1px solid #ddd' }}
        />
      </div>

      <button
        onClick={handleEnroll}
        style={{
          padding: '10px 20px',
          backgroundColor: '#0070f3',
          color: 'white',
          border: 'none',
          cursor: 'pointer',
          fontSize: '16px',
        }}
      >
        Start Enrollment
      </button>

      {error && (
        <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#ffebee', color: '#c62828' }}>
          Error: {error}
        </div>
      )}

      {enrollment && (
        <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#e8f5e9', border: '1px solid #4caf50' }}>
          <h3>✅ Enrollment Started!</h3>
          <p><strong>Enrollment ID:</strong> {enrollment.id}</p>
          <p><strong>Workflow ID:</strong> {enrollment.workflowId}</p>
          <p><strong>Status:</strong> {enrollment.status}</p>
          <p style={{ fontSize: '12px', color: '#666' }}>
            Use the enrollment ID "{enrollment.id}" in the "Monitor Workflow" tab to track progress.
          </p>
        </div>
      )}
    </div>
  );
}

function MonitorTab() {
  const [enrollmentId, setEnrollmentId] = useState('');
  const [enrollment, setEnrollment] = useState<any>(null);
  const [updateStepsJson, setUpdateStepsJson] = useState('');
  const [error, setError] = useState('');
  const [updateSuccess, setUpdateSuccess] = useState(false);

  const handleCheck = async () => {
    try {
      setError('');
      setUpdateSuccess(false);
      const result = await api.getEnrollment(enrollmentId);
      setEnrollment(result);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleUpdateCadence = async () => {
    try {
      setError('');
      setUpdateSuccess(false);
      const steps = JSON.parse(updateStepsJson);
      await api.updateEnrollmentCadence(enrollmentId, steps);
      setUpdateSuccess(true);
      // Refresh enrollment data
      await handleCheck();
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h2>Monitor Workflow</h2>

      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
          Enrollment ID:
        </label>
        <input
          type="text"
          value={enrollmentId}
          onChange={(e) => setEnrollmentId(e.target.value)}
          placeholder="e.g., enr_1"
          style={{ width: '100%', padding: '8px', fontSize: '14px', border: '1px solid #ddd' }}
        />
      </div>

      <button
        onClick={handleCheck}
        style={{
          padding: '10px 20px',
          backgroundColor: '#0070f3',
          color: 'white',
          border: 'none',
          cursor: 'pointer',
          fontSize: '16px',
        }}
      >
        Check Status
      </button>

      {error && (
        <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#ffebee', color: '#c62828' }}>
          Error: {error}
        </div>
      )}

      {enrollment && (
        <div style={{ marginTop: '20px' }}>
          <div style={{ padding: '15px', backgroundColor: '#f5f5f5', border: '1px solid #ddd' }}>
            <h3>📊 Workflow Status</h3>
            <p><strong>Status:</strong> <span style={{ 
              color: enrollment.status === 'COMPLETED' ? '#4caf50' : enrollment.status === 'FAILED' ? '#f44336' : '#ff9800'
            }}>{enrollment.status}</span></p>
            <p><strong>Current Step Index:</strong> {enrollment.currentStepIndex}</p>
            <p><strong>Steps Version:</strong> {enrollment.stepsVersion}</p>
            <p><strong>Contact Email:</strong> {enrollment.contactEmail}</p>
            <p><strong>Workflow ID:</strong> {enrollment.workflowId}</p>
          </div>

          <div style={{ marginTop: '30px' }}>
            <h3>Update Running Workflow</h3>
            <p style={{ color: '#666', fontSize: '14px' }}>
              Update the cadence steps while the workflow is running. The workflow will continue from the current step with the new definition.
            </p>

            <div style={{ marginTop: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                New Steps (JSON):
              </label>
              <textarea
                value={updateStepsJson}
                onChange={(e) => setUpdateStepsJson(e.target.value)}
                rows={10}
                placeholder='[{"id":"1","type":"SEND_EMAIL","subject":"Updated","body":"New content"},{"id":"2","type":"WAIT","seconds":5}]'
                style={{
                  width: '100%',
                  padding: '8px',
                  fontSize: '14px',
                  fontFamily: 'monospace',
                  border: '1px solid #ddd',
                }}
              />
            </div>

            <button
              onClick={handleUpdateCadence}
              style={{
                marginTop: '10px',
                padding: '10px 20px',
                backgroundColor: '#ff9800',
                color: 'white',
                border: 'none',
                cursor: 'pointer',
                fontSize: '16px',
              }}
            >
              Update Workflow Cadence
            </button>

            {updateSuccess && (
              <div style={{ marginTop: '15px', padding: '10px', backgroundColor: '#e8f5e9', color: '#2e7d32' }}>
                ✅ Cadence updated successfully! The workflow will continue with the new steps.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
