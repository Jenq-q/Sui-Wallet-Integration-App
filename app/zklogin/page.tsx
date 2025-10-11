"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";

// Page component for displaying authenticated user's zkLogin profile info
export default function ZkLoginPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userInfo, setUserInfo] = useState<{
    address: string;
    email?: string;
    name?: string;
  } | null>(null);

  // On mount, retrieve session storage data for authentication
  useEffect(() => {
    const savedAddress = sessionStorage.getItem("zklogin_address");
    const savedEmail = sessionStorage.getItem("zklogin_email");
    const savedName = sessionStorage.getItem("zklogin_name");

    // If address found, user is authenticated; else redirect to home
    if (savedAddress) {
      setIsAuthenticated(true);
      setUserInfo({
        address: savedAddress,
        email: savedEmail || undefined,
        name: savedName || undefined,
      });
    } else {
      router.push("/");
    }
  }, [router]);

  // Logout handler clears session storage and redirects to home
  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserInfo(null);
    sessionStorage.removeItem("zklogin_address");
    sessionStorage.removeItem("zklogin_email");
    sessionStorage.removeItem("zklogin_name");
    sessionStorage.removeItem("zklogin_ephemeral");
    sessionStorage.removeItem("zklogin_jwt");
    sessionStorage.removeItem("zklogin_salt");
    sessionStorage.removeItem("zklogin_proof");
    toast.info("Logged out");
    router.push("/");
  };

  if (!isAuthenticated) {
    return null; // Render nothing while redirecting
  }

  return (
    <main className="min-h-screen flex flex-col bg-gradient-to-br from-slate-800 via-white-700 via-white-600 via-white-300 via-white-100 to-slate-10">
      {/* Header showing app name and login method */}
      <div className="flex w-full max-w-4xl mx-auto items-center justify-between py-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold mb-1 text-white">
            Sui Wallet Integration App
          </h1>
          <p className="text-lg md:text-xl font-semibold text-gray-800 italic">
            zkLogin (Google OAuth) Method
          </p>
        </div>
      </div>

      {/* Profile info card showing user's details from zkLogin */}
      <div className="w-full max-w-2xl mx-auto flex flex-col gap-2 pb-12">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-xl">Profile Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {userInfo?.name && (
              <div>
                <Label className="text-xs uppercase text-muted-foreground">
                  Name
                </Label>
                <p className="font-medium">{userInfo.name}</p>
              </div>
            )}

            {userInfo?.email && (
              <div>
                <Label className="text-xs uppercase text-muted-foreground">
                  Email
                </Label>
                <p className="font-medium">{userInfo.email}</p>
              </div>
            )}

            <div>
              <Label className="text-xs uppercase text-muted-foreground">
                zkLogin Address
              </Label>
              <p className="font-mono break-all">{userInfo?.address}</p>
            </div>

            <Button onClick={handleLogout} className="w-full">
              Logout
            </Button>
          </CardContent>
        </Card>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-xl">ToDos</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>Add zklogin-send-transaction</li>
              <li>Add wallet balance</li>
              <li>Add recent Transactions</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
