export async function streamStudy(
  query: string,
  isReference: boolean,
  onChunk: (text: string) => void,
  onDone: () => void,
  onError: (error: string) => void
): Promise<void> {
  try {
    const response = await fetch('/api/study', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, isReference }),
    });

    if (!response.ok) {
      onError('Failed to start study. Please check your API key.');
      return;
    }

    const reader = response.body?.getReader();
    if (!reader) {
      onError('Stream not available');
      return;
    }

    const decoder = new TextDecoder();
    let buffer = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() || '';

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          try {
            const data = JSON.parse(line.slice(6));
            if (data.done) {
              onDone();
              return;
            }
            if (data.text) {
              onChunk(data.text);
            }
            if (data.error) {
              onError(data.error);
              return;
            }
          } catch {
            // Skip malformed JSON lines
          }
        }
      }
    }

    onDone();
  } catch (error) {
    onError(error instanceof Error ? error.message : 'Unknown error');
  }
}

export async function streamChat(
  messages: Array<{ role: string; content: string }>,
  studyContext: string,
  onChunk: (text: string) => void,
  onDone: () => void,
  onError: (error: string) => void
): Promise<void> {
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages, studyContext }),
    });

    if (!response.ok) {
      onError('Failed to send message. Please try again.');
      return;
    }

    const reader = response.body?.getReader();
    if (!reader) {
      onError('Stream not available');
      return;
    }

    const decoder = new TextDecoder();
    let buffer = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() || '';

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          try {
            const data = JSON.parse(line.slice(6));
            if (data.done) {
              onDone();
              return;
            }
            if (data.text) {
              onChunk(data.text);
            }
            if (data.error) {
              onError(data.error);
              return;
            }
          } catch {
            // Skip malformed JSON lines
          }
        }
      }
    }

    onDone();
  } catch (error) {
    onError(error instanceof Error ? error.message : 'Unknown error');
  }
}
