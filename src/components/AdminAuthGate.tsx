import React from 'react';
import { User } from 'firebase/auth';
import { ArrowLeft, Lock, LogIn, LogOut, ShieldAlert, ShieldCheck } from 'lucide-react';
import { PageRoute } from '../types/apn';

interface AdminAuthGateProps {
  authReady: boolean;
  user: User | null;
  isAdmin: boolean;
  authError: string;
  onSignInWithGoogle: () => Promise<void>;
  onSignOut: () => Promise<void>;
  onNavigate: (route: PageRoute) => void;
  children: React.ReactNode;
}

export const AdminAuthGate: React.FC<AdminAuthGateProps> = ({
  authReady,
  user,
  isAdmin,
  authError,
  onSignInWithGoogle,
  onSignOut,
  onNavigate,
  children,
}) => {
  if (!authReady) {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-slate-50 flex items-center justify-center px-4 py-16">
        <div className="bg-white border border-slate-200 rounded-2xl p-8 max-w-md w-full text-center">
          <div className="w-10 h-10 rounded-full border-2 border-teal-700 border-t-transparent animate-spin mx-auto mb-4" />
          <p className="text-sm font-medium text-slate-700">
            Verifying administrator credentials...
          </p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-slate-50 flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-slate-900 text-teal-400 flex items-center justify-center mb-6">
            <Lock className="w-5 h-5" />
          </div>

          <p className="text-xs font-semibold text-teal-800 mb-1">
            Restricted Editorial Console
          </p>
          <h1 className="font-display text-2xl font-bold text-slate-950 tracking-tight mb-2">
            Blog CMS Admin Sign-In
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed mb-6">
            Access to blog drafts, scheduled publishing queues, article editing, and editorial
            analytics is restricted strictly to authorized APN Consulting administrators.
          </p>

          {authError && (
            <div
              role="alert"
              className="mb-5 p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs leading-relaxed font-medium text-red-800"
            >
              {authError}
            </div>
          )}

          <button
            type="button"
            onClick={() => void onSignInWithGoogle()}
            className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors mb-4"
          >
            <LogIn className="w-4 h-4" />
            <span>Sign in with Google Admin Account</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('resources-blog')}
            className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-slate-600 hover:text-slate-950 border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Public Blog</span>
          </button>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-slate-50 flex items-center justify-center px-4 py-16">
        <div className="max-w-lg w-full bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-red-50 border border-red-200 text-red-700 flex items-center justify-center mb-6">
            <ShieldAlert className="w-5 h-5" />
          </div>

          <p className="text-xs font-semibold text-red-700 mb-1">
            403 · Administrator Access Required
          </p>
          <h1 className="font-display text-2xl font-bold text-slate-950 tracking-tight mb-2">
            Unauthorized Account
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed mb-5">
            You are signed in as{' '}
            <strong className="text-slate-900">{user.email || 'Unknown Account'}</strong>, which
            does not have CMS administrator permissions for APN Consulting. Drafts, scheduled posts,
            and analytics remain locked.
          </p>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 mb-6 flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
            <span>
              If you are an APN Consulting administrator, switch to your authorized Google account
              or contact the primary site administrator to grant access.
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={() => void onSignInWithGoogle()}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors"
            >
              <LogIn className="w-4 h-4" />
              <span>Switch Account</span>
            </button>
            <button
              type="button"
              onClick={() => void onSignOut()}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-slate-700 border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('resources-blog')}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-teal-800 border border-teal-200 bg-teal-50 hover:bg-teal-100 rounded-lg transition-colors"
            >
              <span>Public Blog</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
