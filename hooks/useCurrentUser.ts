import { getCurrentUser } from "@/services/userService";
import { useQuery } from "@tanstack/react-query";

export function useCurrentUser() {
  return useQuery({
    queryKey: ["currentUser"],
    queryFn: async () => await getCurrentUser(),
  });
}
