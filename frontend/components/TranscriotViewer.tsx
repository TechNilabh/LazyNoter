interface Props {
  transcript: string;
  summary: string;
}

export default function TranscriptViewer({ transcript, summary }: Props) {
  return (
    <div className="p-4 rounded-md bg-white shadow-md">
      <h2 className="font-bold text-lg mb-2">Transcript</h2>
      <pre>{transcript}</pre>
      <h2 className="font-bold text-lg mt-4 mb-2">Summary</h2>
      <pre>{summary}</pre>
    </div>
  );
}
