import useWindowResize from ".";

export default function UseWindowResizeTest() {
  const windowSize = useWindowResize();
  const { width, height } = windowSize;

  return (
    <div>
      <h2>Use window resize hook</h2>
      <p>width is {width}</p>
      <p>height is {height}</p>
    </div>
  );
}
