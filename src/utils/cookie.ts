// Simple cookie helper utility
class CookieHelper {
  get(name: string): string | undefined {
    if (typeof document === 'undefined') return undefined;
    
    const cookie = document.cookie
      .split(';')
      .map((part) => part.trim())
      .find((part) => part.startsWith(`${name}=`));
    
    if (!cookie) return undefined;
    
    return decodeURIComponent(cookie.split('=').slice(1).join('='));
  }

  set(name: string, value: string, options?: {
    expires?: Date;
    maxAge?: number;
    path?: string;
    domain?: string;
    secure?: boolean;
    sameSite?: 'strict' | 'lax' | 'none';
  }): void {
    if (typeof document === 'undefined') return;

    let cookie = `${name}=${encodeURIComponent(value)}`;

    if (options?.expires) {
      cookie += `; expires=${options.expires.toUTCString()}`;
    }

    if (options?.maxAge) {
      cookie += `; max-age=${options.maxAge}`;
    }

    if (options?.path) {
      cookie += `; path=${options.path}`;
    }

    if (options?.domain) {
      cookie += `; domain=${options.domain}`;
    }

    if (options?.secure) {
      cookie += `; secure`;
    }

    if (options?.sameSite) {
      cookie += `; samesite=${options.sameSite}`;
    }

    document.cookie = cookie;
  }

  delete(name: string, options?: { path?: string; domain?: string }): void {
    this.set(name, '', {
      ...options,
      expires: new Date(0),
    });
  }
}

const cookieHelper = new CookieHelper();
export default cookieHelper;
