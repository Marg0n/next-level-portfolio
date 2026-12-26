"use client";

import { useEffect, useState } from "react";
import { Project } from "@/types/types";

const endpoint = "/api/projects";

export const useProjectData = () => {
  const [data, setData] = useState<Project[] | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchGitHubData = async () => {
      setLoading(true);
      setError(null);

      try {
        //? Make the fetch request to the API route with the token as a query parameter
        const response = await fetch(endpoint);

        // console.log("response:", response);

        //? Check if the response is valid (status OK)
        if (!response.ok) {
          throw new Error(`Failed to fetch: ${response.statusText}`);
        }

        //? Parse the JSON response
        const result: Project[] = await response.json();

        //? Store the response data in state
        setData(result);
      } catch (err) {
        console.error("Error fetching GitHub data:", err);
        setError(err as Error);
        setData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchGitHubData();
  }, []);

  return { data, loading, error };
};
