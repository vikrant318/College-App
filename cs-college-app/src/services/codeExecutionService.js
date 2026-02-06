const API_BASE_URL = 'https://api.rapidapi.com/judge0/api/v2';
const RAPID_API_KEY = 'YOUR_RAPIDAPI_KEY'; // You'll need to get this from RapidAPI

// Language ID mapping for Judge0 API
const LANGUAGE_CONFIG = {
  python: {
    id: 71,
    version: '3.9.4',
    template: 'python3'
  },
  javascript: {
    id: 63,
    version: '16.3.0',
    template: 'nodejs'
  },
  cpp: {
    id: 54,
    version: 'GCC 11.2.0',
    template: 'cpp'
  },
  java: {
    id: 62,
    version: 'JDK 17.0.1',
    template: 'java'
  },
  csharp: {
    id: 51,
    version: 'Mono 6.12.0',
    template: 'csharp'
  },
  ruby: {
    id: 72,
    version: '3.0.0',
    template: 'ruby'
  },
  php: {
    id: 68,
    version: '8.0.2',
    template: 'php'
  },
  swift: {
    id: 83,
    version: '5.3.3',
    template: 'swift'
  },
  rust: {
    id: 73,
    version: '1.50.0',
    template: 'rust'
  },
  go: {
    id: 60,
    version: '1.16.2',
    template: 'go'
  }
};

const submitCode = async (code, languageId, stdin = '', options = {}) => {
  try {
    const {
      timeLimit = 2,
      memoryLimit = 128000,
      compilerOptions = ''
    } = options;

    // Validate input size
    const totalSize = (code.length + stdin.length);
    if (totalSize > 50000) {
      throw new Error('Code and input size too large (max 50KB)');
    }

    const response = await fetch(`${API_BASE_URL}/submissions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-RapidAPI-Key': RAPID_API_KEY,
        'X-RapidAPI-Host': 'judge0-ce.p.rapidapi.com'
      },
      body: JSON.stringify({
        source_code: code,
        language_id: languageId,
        stdin: stdin,
        cpu_time_limit: timeLimit,
        memory_limit: memoryLimit,
        compiler_options: compilerOptions,
        command_line_arguments: options.args || '',
        enable_per_process_and_thread_time_limit: true,
        enable_network: false // Security: Disable network access
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Failed to submit code');
    }

    const data = await response.json();
    return data.token;
  } catch (error) {
    throw new Error(`Code submission failed: ${error.message}`);
  }
};

const getSubmissionResult = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/submissions/${token}`, {
      method: 'GET',
      headers: {
        'X-RapidAPI-Key': RAPID_API_KEY,
        'X-RapidAPI-Host': 'judge0-ce.p.rapidapi.com'
      }
    });

    if (!response.ok) {
      throw new Error('Failed to get submission result');
    }

    return await response.json();
  } catch (error) {
    throw new Error(`Failed to get result: ${error.message}`);
  }
};

const pollSubmissionResult = async (token, maxAttempts = 10) => {
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const result = await getSubmissionResult(token);
    if (result.status.id >= 3) { // Status 3 or higher means processing is complete
      return result;
    }
    await new Promise(resolve => setTimeout(resolve, 1000)); // Wait 1 second before next attempt
  }
  throw new Error('Execution timed out');
};

// Main code execution function
export const executeCode = async (code, language) => {
  try {
    // Handle HTML/CSS separately
    if (language === 'html' || language === 'css') {
      return {
        success: true,
        output: code,
        error: '',
        exitCode: 0,
        isPreview: true,
        language
      };
    }

    // For other programming languages
    const langConfig = LANGUAGE_CONFIG[language];
    if (!langConfig) {
      throw new Error('Unsupported programming language');
    }

    // Submit code and get token
    const token = await submitCode(code, langConfig.id);
    
    // Poll for results
    const result = await pollSubmissionResult(token);

    // Process the execution result
    const isSuccess = result.status.id === 3; // 3 = Accepted
    return {
      success: isSuccess,
      output: result.stdout || '',
      error: result.stderr || result.status.description || '',
      exitCode: result.exit_code || 0,
      isPreview: false,
      executionTime: result.time,
      memory: result.memory,
      language: language,
      version: langConfig.version
    };
  } catch (error) {
    return {
      success: false,
      output: '',
      error: error.message,
      exitCode: 1,
      isPreview: false,
      language: language
    };
  }
};