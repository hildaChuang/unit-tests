import { fetchUser } from "../src/fetchUser";

describe('fetchUser', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test('fetch user return mock data', async () => {
    // 建立模擬的 fetch 函式
    const mockFetch = jest.fn().mockResolvedValue({
      json: () => Promise.resolve({
        id: 1,
        name: 'Hilda'
      })
    });

    // 將全域 fetch 替換成 mock
    global.fetch = mockFetch as any;

    // 執行函式
    const user = await fetchUser(1);

    expect(user.name).toBe('Hilda');
    expect(mockFetch).toHaveBeenCalledTimes(1);
  });

  test('fetch user handles error', async () => {
    const mockFetch = jest.fn().mockRejectedValue(new Error('User Not Found'));
    global.fetch = mockFetch as any;

    await expect(fetchUser(2)).rejects.toThrow('User Not Found');
  });

});
