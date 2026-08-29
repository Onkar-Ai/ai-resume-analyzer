import request from 'supertest';
import app from '../src/index.js';

describe('POST /api/analyze Endpoint Integration Tests', () => {
  it('should return 400 MISSING_FILE when no resume file is attached', async () => {
    const res = await request(app)
      .post('/api/analyze')
      .field('jobDescription', 'Senior React Developer with Node.js and TypeScript skills');
    
    expect(res.statusCode).toEqual(400);
    expect(res.body.success).toBe(false);
    expect(res.body.code).toEqual('MISSING_FILE');
  });

  it('should return 400 INVALID_JOB_DESCRIPTION when JD is missing or too short', async () => {
    const fakeBuffer = Buffer.from('John Doe Senior Software Engineer React Node.js SQL Docker Kubernetes experience');
    
    const res = await request(app)
      .post('/api/analyze')
      .attach('resume', fakeBuffer, { filename: 'resume.pdf', contentType: 'application/pdf' })
      .field('jobDescription', 'Too short');

    expect(res.statusCode).toEqual(400);
    expect(res.body.success).toBe(false);
    expect(res.body.code).toEqual('INVALID_JOB_DESCRIPTION');
  });

  it('should return health status on GET /api/health', async () => {
    const res = await request(app).get('/api/health');
    expect(res.statusCode).toEqual(200);
    expect(res.body.status).toEqual('healthy');
  });
});
