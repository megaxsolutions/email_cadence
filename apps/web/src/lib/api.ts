const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export const api = {
  // Cadence endpoints
  async createCadence(name: string, steps: any[]) {
    const res = await fetch(`${API_URL}/cadences`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, steps }),
    });
    return res.json();
  },

  async getCadence(id: string) {
    const res = await fetch(`${API_URL}/cadences/${id}`);
    return res.json();
  },

  async updateCadence(id: string, data: any) {
    const res = await fetch(`${API_URL}/cadences/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return res.json();
  },

  // Enrollment endpoints
  async createEnrollment(cadenceId: string, contactEmail: string) {
    const res = await fetch(`${API_URL}/enrollments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ cadenceId, contactEmail }),
    });
    return res.json();
  },

  async getEnrollment(id: string) {
    const res = await fetch(`${API_URL}/enrollments/${id}`);
    return res.json();
  },

  async updateEnrollmentCadence(id: string, steps: any[]) {
    const res = await fetch(`${API_URL}/enrollments/${id}/update-cadence`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ steps }),
    });
    return res.json();
  },
};
