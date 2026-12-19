interface CodeFile {
  name: string;
  path: string;
  language: string;
  code: string;
  description: string;
  patterns: string[];
}

export const codeFiles: CodeFile[] = [
  {
    name: "useApi.ts",
    path: "src/hooks/useApi.ts",
    language: "typescript",
    description: "Custom Hook for API calls with loading & error states",
    patterns: ["Custom Hook", "Generic Types", "Error Handling"],
    code: `// Custom Hook Pattern - Reusable API Logic with SOLID Principles
import { useState, useCallback } from 'react';

interface ApiState<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
}

interface UseApiOptions<T> {
  onSuccess?: (data: T) => void;
  onError?: (error: Error) => void;
}

export function useApi<T, P extends unknown[]>(
  apiFunction: (...args: P) => Promise<T>,
  options?: UseApiOptions<T>
) {
  const [state, setState] = useState<ApiState<T>>({
    data: null,
    loading: false,
    error: null,
  });

  const execute = useCallback(
    async (...args: P): Promise<T | null> => {
      setState(prev => ({ ...prev, loading: true, error: null }));

      try {
        const data = await apiFunction(...args);
        setState({ data, loading: false, error: null });
        options?.onSuccess?.(data);
        return data;
      } catch (error) {
        const err = error instanceof Error ? error : new Error('Unknown error');
        setState({ data: null, loading: false, error: err });
        options?.onError?.(err);
        return null;
      }
    },
    [apiFunction, options]
  );

  const reset = useCallback(() => {
    setState({ data: null, loading: false, error: null });
  }, []);

  return { ...state, execute, reset };
}`,
  },
  {
    name: "withAuth.tsx",
    path: "src/hoc/withAuth.tsx",
    language: "typescript",
    description: "Higher-Order Component for route protection",
    patterns: ["HOC Pattern", "Auth Guard", "Role-Based Access"],
    code: `// Higher-Order Component Pattern - Authentication Wrapper
import { ComponentType, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';

interface WithAuthOptions {
  redirectTo?: string;
  roles?: string[];
}

export function withAuth<P extends object>(
  WrappedComponent: ComponentType<P>,
  options: WithAuthOptions = {}
) {
  const { redirectTo = '/login', roles = [] } = options;

  function AuthenticatedComponent(props: P) {
    const router = useRouter();
    const { user, isAuthenticated, isLoading } = useAuth();

    useEffect(() => {
      if (!isLoading && !isAuthenticated) {
        router.replace(redirectTo);
      }

      if (!isLoading && isAuthenticated && roles.length > 0) {
        const hasRequiredRole = roles.some(role =>
          user?.roles?.includes(role)
        );
        if (!hasRequiredRole) {
          router.replace('/unauthorized');
        }
      }
    }, [isLoading, isAuthenticated, user, router]);

    if (isLoading) return <LoadingSpinner />;
    if (!isAuthenticated) return null;

    return <WrappedComponent {...props} />;
  }

  AuthenticatedComponent.displayName =
    \`withAuth(\${WrappedComponent.displayName || WrappedComponent.name})\`;

  return AuthenticatedComponent;
}`,
  },
  {
    name: "UserRepository.ts",
    path: "src/domain/repositories/UserRepository.ts",
    language: "typescript",
    description: "Repository Pattern with Interface Segregation",
    patterns: ["Repository", "SOLID", "Dependency Inversion"],
    code: `// Repository Pattern - Clean Architecture Data Layer
import { User, UserCreateDTO, UserUpdateDTO } from '@/domain/entities/User';

interface IReadRepository<T, ID> {
  findById(id: ID): Promise<T | null>;
  findAll(): Promise<T[]>;
}

interface IWriteRepository<T, CreateDTO, UpdateDTO, ID> {
  create(data: CreateDTO): Promise<T>;
  update(id: ID, data: UpdateDTO): Promise<T>;
  delete(id: ID): Promise<void>;
}

export interface IUserRepository
  extends IReadRepository<User, string>,
          IWriteRepository<User, UserCreateDTO, UserUpdateDTO, string> {
  findByEmail(email: string): Promise<User | null>;
  findByRole(role: string): Promise<User[]>;
}

export class UserRepository implements IUserRepository {
  constructor(private readonly apiClient: IApiClient) {}

  async findById(id: string): Promise<User | null> {
    return this.apiClient.get<User>(\`/users/\${id}\`);
  }

  async findAll(): Promise<User[]> {
    return this.apiClient.get<User[]>('/users');
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.apiClient.get<User>(\`/users/email/\${email}\`);
  }

  async findByRole(role: string): Promise<User[]> {
    return this.apiClient.get<User[]>(\`/users/role/\${role}\`);
  }

  async create(data: UserCreateDTO): Promise<User> {
    return this.apiClient.post<User>('/users', data);
  }

  async update(id: string, data: UserUpdateDTO): Promise<User> {
    return this.apiClient.patch<User>(\`/users/\${id}\`, data);
  }

  async delete(id: string): Promise<void> {
    await this.apiClient.delete(\`/users/\${id}\`);
  }
}`,
  },
  {
    name: "ServiceFactory.ts",
    path: "src/application/factories/ServiceFactory.ts",
    language: "typescript",
    description: "Factory Pattern for Dependency Injection",
    patterns: ["Factory", "Singleton", "DI Container"],
    code: `// Factory Pattern - Dependency Injection Container
import { IUserRepository, UserRepository } from '@/domain/repositories';
import { IApiClient, AxiosApiClient } from '@/infrastructure/api';
import { UserService } from '@/application/services/UserService';

class ServiceFactory {
  private static instance: ServiceFactory;
  private readonly services = new Map<string, unknown>();

  private constructor() {}

  static getInstance(): ServiceFactory {
    if (!ServiceFactory.instance) {
      ServiceFactory.instance = new ServiceFactory();
    }
    return ServiceFactory.instance;
  }

  private getOrCreate<T>(key: string, factory: () => T): T {
    if (!this.services.has(key)) {
      this.services.set(key, factory());
    }
    return this.services.get(key) as T;
  }

  getApiClient(): IApiClient {
    return this.getOrCreate('apiClient', () =>
      new AxiosApiClient(process.env.NEXT_PUBLIC_API_URL!)
    );
  }

  getUserRepository(): IUserRepository {
    return this.getOrCreate('userRepository', () =>
      new UserRepository(this.getApiClient())
    );
  }

  getUserService(): UserService {
    return this.getOrCreate('userService', () =>
      new UserService(this.getUserRepository())
    );
  }
}

export const factory = ServiceFactory.getInstance();`,
  },
  {
    name: "useForm.ts",
    path: "src/hooks/useForm.ts",
    language: "typescript",
    description: "Type-Safe Form Hook with Zod Validation",
    patterns: ["Custom Hook", "Zod Schema", "Form State"],
    code: `// Advanced Form Hook - Type-Safe Form Management
import { useState, useCallback, useMemo } from 'react';
import { z, ZodSchema } from 'zod';

type FormErrors<T> = Partial<Record<keyof T, string>>;

interface UseFormOptions<T extends Record<string, unknown>> {
  initialValues: T;
  schema: ZodSchema<T>;
  onSubmit: (values: T) => Promise<void> | void;
}

export function useForm<T extends Record<string, unknown>>({
  initialValues,
  schema,
  onSubmit,
}: UseFormOptions<T>) {
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<FormErrors<T>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = useCallback((data: T): FormErrors<T> => {
    const result = schema.safeParse(data);
    if (result.success) return {};

    return result.error.issues.reduce((acc, issue) => {
      const field = issue.path[0] as keyof T;
      acc[field] = issue.message;
      return acc;
    }, {} as FormErrors<T>);
  }, [schema]);

  const isValid = useMemo(() =>
    Object.keys(validate(values)).length === 0,
    [values, validate]
  );

  const handleChange = useCallback((field: keyof T) =>
    (value: T[keyof T]) => {
      setValues(prev => ({ ...prev, [field]: value }));
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }, []);

  const handleSubmit = useCallback(async (e?: React.FormEvent) => {
    e?.preventDefault();
    const validationErrors = validate(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit(values);
    } finally {
      setIsSubmitting(false);
    }
  }, [values, validate, onSubmit]);

  return { values, errors, isSubmitting, isValid, handleChange, handleSubmit };
}`,
  },
];
