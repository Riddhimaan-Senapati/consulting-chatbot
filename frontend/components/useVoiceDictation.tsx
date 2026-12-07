import { useState, useCallback } from 'react';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';

/**
 * Custom hook for voice dictation using react-speech-recognition.
 * Returns: {
 *   input: string,
 *   setInput: (val: string) => void,
 *   listening: boolean,
 *   toggleListening: () => void,
 *   browserSupportsSpeechRecognition: boolean,
 *   resetTranscript: () => void
 * }
 */
export function useVoiceDictation(initialValue = '') {
  const [input, setInput] = useState(initialValue);
  const [isListening, setIsListening] = useState(false);
  const {
    transcript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition
  } = useSpeechRecognition();

  // Update input field with transcript when voice input changes.
  // Tracks the previous transcript in state and adjusts during render (instead of syncing in an effect).
  // Starts as null so the first render behaves like the original effect's mount run.
  const [prevTranscript, setPrevTranscript] = useState<string | null>(null);
  if (transcript !== prevTranscript) {
    setPrevTranscript(transcript);
    if (transcript) {
      setInput(transcript);
    }
  }

  // Toggle voice recognition
  const toggleListening = useCallback(() => {
    if (listening) {
      SpeechRecognition.stopListening();
      setIsListening(false);
    } else {
      SpeechRecognition.startListening({ continuous: true, language: 'en-US' });
      setIsListening(true);
      resetTranscript();
    }
  }, [listening, resetTranscript]);

  return {
    input,
    setInput,
    listening,
    isListening,
    toggleListening,
    browserSupportsSpeechRecognition,
    resetTranscript,
  };
}
