import { fireEvent, render, screen } from '@testing-library/react';
import IntroPage from './IntroPage';

test('shows the existing logo with explicit dimensions and a keyboard-accessible skip action', () => {
  const onSkip = jest.fn();
  render(<IntroPage onSkip={onSkip} />);
  expect(screen.getByRole('img', { name: 'ASSISTAR' })).toHaveAttribute('width', '594');
  const skip = screen.getByRole('button', { name: '바로 입장' });
  expect(skip).toHaveFocus();
  fireEvent.click(skip);
  expect(onSkip).toHaveBeenCalledTimes(1);
});

test('Escape skips and Tab remains within the intro', () => {
  const onSkip = jest.fn();
  render(<IntroPage onSkip={onSkip} />);
  fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Tab' });
  expect(screen.getByRole('button', { name: '바로 입장' })).toHaveFocus();
  fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' });
  expect(onSkip).toHaveBeenCalledTimes(1);
});

test('the home chunk loading fallback remains branded without pretending it can skip unloaded code', () => {
  render(<IntroPage loading />);
  expect(screen.getByRole('status')).toHaveAccessibleName('메인 화면을 불러오는 중입니다');
  expect(screen.getByRole('img', { name: 'ASSISTAR' })).toBeInTheDocument();
  expect(screen.queryByRole('button')).not.toBeInTheDocument();
});
