import VoiceControls from '../VoiceControls.jsx';
export default function VoiceRecorder({onTranscript,busy}) {
  return <VoiceControls onTranscript={onTranscript} busy={busy}/>;
}
