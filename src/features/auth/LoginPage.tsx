import React, { useState } from 'react';
import { useNavigate, NavLink } from 'react-router-dom';
import { MessageSquare, Shield, ArrowRight, Lock, Mail } from 'lucide-react';
import { Card, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();

  const [email, setEmail] = useState(user.email);
  const [password, setPassword] = useState('••••••••••••');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      toast('Authenticated via JWT simulation. Welcome back!', 'success');
      navigate('/');
    }, 500);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-50 p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#25D366] text-[#14243A] shadow-xs">
            <MessageSquare className="h-6 w-6 fill-current" />
          </div>
          <h1 className="text-xl font-extrabold text-[#14243A]">Antigravity WhatsApp CRM</h1>
          <p className="text-xs text-slate-500">
            Multi-tenant customer operations & conversational sales platform
          </p>
        </div>

        {/* Login Form Card */}
        <Card className="shadow-lg border-slate-200">
          <CardContent className="p-6">
            <form onSubmit={handleLogin} className="space-y-4">
              <Input
                label="Work Email Address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                leftIcon={<Mail className="h-4 w-4" />}
                required
              />

              <Input
                label="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                leftIcon={<Lock className="h-4 w-4" />}
                required
              />

              <div className="flex items-center justify-between text-xs">
                <label className="flex items-center gap-1.5 text-slate-600">
                  <input type="checkbox" defaultChecked className="rounded border-slate-300" />
                  Remember this device
                </label>
                <a href="#forgot" className="text-slate-500 hover:text-slate-900 font-medium">
                  Forgot password?
                </a>
              </div>

              <Button
                type="submit"
                variant="primary"
                className="w-full"
                isLoading={isLoading}
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                Sign In to Workspace
              </Button>
            </form>

            <div className="mt-5 pt-4 border-t border-slate-100 text-center text-xs text-slate-500">
              Need a new workspace?{' '}
              <NavLink to="/onboarding" className="font-semibold text-[#14243A] hover:underline">
                Register Organization
              </NavLink>
            </div>
          </CardContent>
        </Card>

        {/* Multi-tenant disclaimer */}
        <p className="text-center text-[11px] text-slate-400">
          Enforced by PostgreSQL tenant schemas and row-level authorization.
        </p>
      </div>
    </div>
  );
};
