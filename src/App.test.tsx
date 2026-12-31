import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('메인 화면의 제품 영상은 무음으로 자동 재생되고 소리를 켤 수 있다', async () => {
  window.history.replaceState(null, '', '/main');
  render(<App />);

  const video = await screen.findByLabelText<HTMLVideoElement>('Smart Smith Machine 제품 영상');
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(video).toHaveAttribute('autoplay');
  expect(video).toHaveAttribute('playsinline');
  expect(video.muted).toBe(true);
  fireEvent.click(screen.getByRole('button', { name: '소리 켜기' }));
  expect(video.muted).toBe(false);
});
