"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useLoading } from "../context/LoadingContext";

export default function RouteChangeHandler() {
  const router = useRouter();
  const { setIsLoading } = useLoading();

  useEffect(() => {
    const handleRouteChangeStart = () => setIsLoading(true);
    const handleRouteChangeComplete = () => setIsLoading(false);

    // Route change start/complete events
    router.events.on("routeChangeStart", handleRouteChangeStart);
    router.events.on("routeChangeComplete", handleRouteChangeComplete);
    router.events.on("routeChangeError", handleRouteChangeComplete);

    return () => {
      router.events.off("routeChangeStart", handleRouteChangeStart);
      router.events.off("routeChangeComplete", handleRouteChangeComplete);
      router.events.off("routeChangeError", handleRouteChangeComplete);
    };
  }, [router, setIsLoading]);

  return null;
}
