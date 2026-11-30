const ping = (): void => window.api.ping();

function App(): React.JSX.Element {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center space-y-4 bg-black p-4 text-white select-none">
      <div className="text-center text-3xl font-bold">
        Build an Electron app with <span className="react">React</span>
        &nbsp;and <span className="ts">TypeScript</span>
      </div>
      <p className="font-semibold text-gray-400">
        Please try pressing <code className="rounded-xs bg-gray-800 px-1.25 py-0.75">F12</code> to
        open the devTool
      </p>
      <div className="flex flex-wrap justify-center gap-4 font-semibold">
        <div className="shrink-0">
          <a
            href="https://www.electronjs.org"
            target="_blank"
            rel="noreferrer"
            className="inline-block cursor-pointer rounded-3xl bg-gray-800 px-5 text-center leading-10 whitespace-nowrap text-gray-200 hover:bg-gray-600"
          >
            Documentation
          </a>
        </div>
        <div className="shrink-0">
          <a
            target="_blank"
            rel="noreferrer"
            onClick={ping}
            className="inline-block cursor-pointer rounded-3xl bg-gray-800 px-5 text-center leading-10 whitespace-nowrap text-gray-200 hover:bg-gray-600"
          >
            Send IPC
          </a>
        </div>
      </div>
    </main>
  );
}

export default App;
