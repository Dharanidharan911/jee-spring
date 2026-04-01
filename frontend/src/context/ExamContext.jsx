import { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import api from '../services/api';

const ExamContext = createContext(null);

const initialState = {
  questions: [],
  responses: {}, // questionId -> response object
  currentIndex: 0,
  timeLeft: 10800, // 3 hours in seconds
  status: 'loading', // loading | active | submitted
  error: null,
};

function examReducer(state, action) {
  switch (action.type) {
    case 'START_EXAM':
      return {
        ...state,
        questions: action.payload.questions,
        responses: action.payload.responses,
        timeLeft: action.payload.timeLeft || 10800,
        status: 'active',
      };
    case 'SET_CURRENT_INDEX':
      return { ...state, currentIndex: action.payload };
    case 'UPDATE_RESPONSE':
      return {
        ...state,
        responses: {
          ...state.responses,
          [action.payload.questionId]: action.payload,
        },
      };
    case 'TICK':
      return { ...state, timeLeft: Math.max(0, state.timeLeft - 1) };
    case 'SUBMIT_SUCCESS':
      return { ...state, status: 'submitted' };
    case 'ERROR':
      return { ...state, error: action.payload, status: 'error' };
    default:
      return state;
  }
}

export function ExamProvider({ regId, children }) {
  const [state, dispatch] = useReducer(examReducer, initialState);

  const fetchExamData = useCallback(async () => {
    try {
      const { data } = await api.get(`/cbt/${regId}/questions`);
      const { session, questions } = data.data;

      const responseMap = {};
      session.responses.forEach((r) => {
        responseMap[r.questionId] = r;
      });

      // Calculate time left if startTime is present
      let timeLeft = 10800;
      if (session.startTime) {
        const start = new Date(session.startTime).getTime();
        const now = new Date().getTime();
        const elapsed = Math.floor((now - start) / 1000);
        timeLeft = Math.max(0, 10800 - elapsed);
      }

      dispatch({
        type: 'START_EXAM',
        payload: { questions, responses: responseMap, timeLeft },
      });
    } catch (err) {
      dispatch({ type: 'ERROR', payload: err.message });
    }
  }, [regId]);

  useEffect(() => {
    fetchExamData();
  }, [fetchExamData]);

  useEffect(() => {
    if (state.status !== 'active' || state.timeLeft <= 0) return;
    const timer = setInterval(() => dispatch({ type: 'TICK' }), 1000);
    return () => clearInterval(timer);
  }, [state.status, state.timeLeft]);

  const saveResponse = async (questionId, responseData) => {
    try {
      dispatch({ type: 'UPDATE_RESPONSE', payload: { questionId, ...responseData } });
      await api.put(`/cbt/${regId}/response`, { questionId, ...responseData });
    } catch (err) {
      console.error('Failed to save response', err);
    }
  };

  const submitExam = async () => {
    try {
      await api.post(`/cbt/${regId}/submit`);
      dispatch({ type: 'SUBMIT_SUCCESS' });
    } catch (err) {
      dispatch({ type: 'ERROR', payload: err.message });
    }
  };

  const value = {
    ...state,
    setCurrentIndex: (index) => dispatch({ type: 'SET_CURRENT_INDEX', payload: index }),
    saveResponse,
    submitExam,
  };

  return <ExamContext.Provider value={value}>{children}</ExamContext.Provider>;
}

export const useExam = () => {
  const context = useContext(ExamContext);
  if (!context) throw new Error('useExam must be used within ExamProvider');
  return context;
};
