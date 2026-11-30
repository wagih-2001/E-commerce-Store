import axios from 'axios';

type ApiErrorResponse = {
  message?: string | string[];
};

export function getApiError(error: unknown): string {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    const response = error.response;

    if (!response) {
      return 'Network error. Check your connection.';
    }

    const message = response.data?.message;

    if (Array.isArray(message)) {
      return message.join(', ');
    }

    if (typeof message === 'string' && message.trim()) {
      return message;
    }

    switch (response.status) {
      case 401:
        return 'Unauthorized. Please login again.';
      case 403:
        return 'You do not have permission to perform this action.';
      case 404:
        return 'Resource not found.';
      case 500:
        return 'Internal server error. Please try again later.';
      default:
        return 'Something went wrong.';
    }
  }

  if (error instanceof Error) {
    return error.message;
  }

  return 'Something went wrong.';
}
