import { useState, useCallback } from 'react';
import { trackingAPI, recordingAPI } from '../services/api';

export const useHandTracking = () => {
  const [isTracking, setIsTracking] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [currentMode, setCurrentMode] = useState('audio');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const startTracking = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      await trackingAPI.start();
      setIsTracking(true);
    } catch (err) {
      setError(err.message);
      console.error('Failed to start tracking:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const stopTracking = useCallback(async () => {
    try {
      setLoading(true);
      await trackingAPI.stop();
      setIsTracking(false);
    } catch (err) {
      setError(err.message);
      console.error('Failed to stop tracking:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const changeMode = useCallback(async (mode) => {
    try {
      setError(null);
      await trackingAPI.setMode(mode);
      setCurrentMode(mode);
    } catch (err) {
      setError(err.message);
      console.error('Failed to change mode:', err);
    }
  }, []);

  const startRecording = useCallback(async () => {
    try {
      await recordingAPI.start();
      setIsRecording(true);
    } catch (err) {
      setError(err.message);
      console.error('Failed to start recording:', err);
    }
  }, []);

  const stopRecording = useCallback(async () => {
    try {
      const response = await recordingAPI.stop();
      setIsRecording(false);
      return response.data;
    } catch (err) {
      setError(err.message);
      console.error('Failed to stop recording:', err);
      return null;
    }
  }, []);

  return {
    isTracking,
    isRecording,
    currentMode,
    error,
    loading,
    startTracking,
    stopTracking,
    changeMode,
    startRecording,
    stopRecording
  };
};