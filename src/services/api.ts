import { strings } from '../constants/strings';

const TODOS_URL = 'https://jsonplaceholder.typicode.com/todos';
const QUOTES_URL = 'https://dummyjson.com/quotes/random';
const ADVICE_URL = 'https://api.adviceslip.com/advice';

export interface ApiTodo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

export interface ApiQuote {
  content: string;
  author: string;
}

export async function fetchSampleTodos(limit = 5): Promise<ApiTodo[]> {
  const response = await fetch(`${TODOS_URL}?_limit=${limit}`);
  if (!response.ok) {
    throw new Error('Failed to fetch sample tasks from API');
  }
  return response.json();
}

function getLocalFallbackQuote(): ApiQuote {
  const quotes = strings.quote.fallbacks;
  const index = Math.floor(Math.random() * quotes.length);
  return quotes[index];
}

async function fetchFromDummyJson(): Promise<ApiQuote> {
  const response = await fetch(QUOTES_URL);
  if (!response.ok) {
    throw new Error('DummyJSON request failed');
  }

  const data = (await response.json()) as { quote: string; author: string };
  return {
    content: data.quote,
    author: data.author,
  };
}

async function fetchFromAdviceSlip(): Promise<ApiQuote> {
  const response = await fetch(ADVICE_URL);
  if (!response.ok) {
    throw new Error('Advice Slip request failed');
  }

  const data = (await response.json()) as { slip: { advice: string } };
  return {
    content: data.slip.advice,
    author: 'Advice Slip',
  };
}

export async function fetchDailyQuote(): Promise<ApiQuote> {
  try {
    return await fetchFromDummyJson();
  } catch {
    try {
      return await fetchFromAdviceSlip();
    } catch {
      return getLocalFallbackQuote();
    }
  }
}
