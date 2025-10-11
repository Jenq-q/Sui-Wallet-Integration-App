"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function ZkLoginPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userInfo, setUserInfo] = useState<{
    address: string;
    email?: string;
    name?: string;
  } | null>(null);

  useEffect(() => {
    const savedAddress = sessionStorage.getItem("zklogin_address");
    const savedEmail = sessionStorage.getItem("zklogin_email");
    const savedName = sessionStorage.getItem("zklogin_name");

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
    return null;
  }

  return (
    <main>
      <div>
        <div>
          <div>
            <h1>Sui Wallet dApp</h1>
            <p>zkLogin (Google OAuth) Method</p>
          </div>
        </div>

        <div>
          <div>
            <h3>Profile Information</h3>
            {userInfo?.name && (
              <div>
                <label>Name</label>
                <p>{userInfo.name}</p>
              </div>
            )}

            {userInfo?.email && (
              <div>
                <label>Email</label>
                <p>{userInfo.email}</p>
              </div>
            )}

            <div>
              <label>zkLogin Address</label>
              <p>{userInfo?.address}</p>
            </div>

            <Button onClick={handleLogout}>Logout</Button>
          </div>

          <div>
            <h3>ToDos</h3>
            <ul>
              <li>Add zklogin-send-transaction</li>
              <li>Add wallet balance</li>
              <li>Add recent Transactions</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
