import { ReactNode, createContext, useContext } from "react";
import { User } from "../types/User";
import { useMutation, useQuery } from "@tanstack/react-query";
import { fetchUser, login, logout, registerUser as apiRegisterUser } from "../api/UserApi";
import { queryClient } from "../api/queryClient";

type UserContextType = {
  user: User | null;
  status: 'pending' | 'error' | 'success';
  loginUser: (credentials: { email: string; password: string }) => Promise<void>;
  registerUser: (userData: { email: string; password: string; name: string; surname: string }) => Promise<void>;
  logoutUser: () => Promise<void>;
  refetchUser: () => void;
};

const UserContext = createContext<UserContextType>({
  user: null,
  status: 'pending',
  loginUser: async () => { },
  registerUser: async () => { },
  logoutUser: async () => { },
  refetchUser: () => { },
});

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const {
    data: user = null,
    status,
    refetch
  } = useQuery({
    queryKey: ['user', 'me'],
    queryFn: fetchUser,
    retry: false,
  });

  const loginMutation = useMutation({
    mutationFn: login,
    onSuccess: (userData) => {
      queryClient.setQueryData(['user', 'me'], userData);
      queryClient.invalidateQueries({ queryKey: ['user', 'me'] });
    },
  });

  const registerMutation = useMutation({
    mutationFn: apiRegisterUser,
    onSuccess: () => { },
  });

  const logoutMutation = useMutation({
    mutationFn: logout,
    onSuccess: () => {
      queryClient.setQueryData(['user', 'me'], null);
      queryClient.invalidateQueries({ queryKey: ['user', 'me'] });
    },
  });

  const loginUser = async (credentials: { email: string; password: string }) => {
    await loginMutation.mutateAsync(credentials);
  };

  const registerUser = async (userData: { email: string; password: string; name: string; surname: string }) => {
    await registerMutation.mutateAsync(userData);
  };

  const logoutUser = async () => {
    logoutMutation.mutateAsync();
  };

  const refetchUser = () => {
    refetch();
  };

  return (
    <UserContext.Provider value={{
      user,
      status,
      loginUser,
      registerUser,
      logoutUser,
      refetchUser,
    }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);

  return context;
};