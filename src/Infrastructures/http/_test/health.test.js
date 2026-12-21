import request from 'supertest';
import container from '../../container.js';
import createServer from '../createServer.js';

describe('/health endpoint', () => {
  it('should response 200 and running message', async () => {
    // Arrange
    const app = await createServer(container);

    // Action
    const response = await request(app).get('/health');

    // Assert
    expect(response.status).toEqual(200);
    expect(response.body.status).toEqual('success');
    expect(response.body.message).toEqual('Forum API is running');
  });
});
