import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isInitializing, setIsInitializing] = useState(true);

  // Simulated silent token refresh pattern (Security Best Practice: Avoid localStorage for JWT)
  const refreshSessionToken = useCallback(async () => {
    try {
      // In production, this performs a request to /api/auth/refresh matching HTTP-Only cookies
      const hasCookieSession = sessionStorage.getItem('node_session_active'); 
      
      if (hasCookieSession) {
        // Mocking successful token mutation payload response
        const mockUser = { id: "usr_99X", name: "Abhay Agrahari", role: "SecOps_Lead" };
        const mockNewAccessToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.dummyPayloadToken";
        
        setUser(mockUser);
        setAccessToken(mockNewAccessToken);
        setIsAuthenticated(true);
      } else {
        throw new Error("No refresh session state active.");
      }
    } catch (err) {
      clearAuthData();
    } finally {
      setIsInitializing(false);
    }
  }, []);

  useEffect(() => {
    refreshSessionToken();
  }, [refreshSessionToken]);

  const loginWithOAuthPayload = async (oauthUserToken) => {
    // Session persistence initialization
    sessionStorage.setItem('node_session_active', 'true');
    setUser({ id: "usr_99X", name: "Abhay Agrahari", role: "SecOps_Lead" });
    setAccessToken(oauthUserToken);
    setIsAuthenticated(true);
  };

  const clearAuthData = () => {
    sessionStorage.removeItem('node_session_active');
    setUser(null);
    setAccessToken(null);
    setIsAuthenticated(false);
  };

  const logout = async () => {
    clearAuthData();
  };

  return (
    <AuthContext.Provider value={{ user, accessToken, isAuthenticated, isInitializing, loginWithOAuthPayload, logout, refreshSessionToken }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be mounted inside an AuthProvider workspace wrapper.");
  return context;
}
