CREATE TABLE IF NOT EXISTS projects (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  github_owner TEXT NOT NULL,
  github_repo TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS feedback (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id INTEGER REFERENCES projects(id),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('bug', 'feature', 'improvement', 'question')),
  severity TEXT NOT NULL CHECK (severity IN ('low', 'medium', 'high', 'critical')),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'completed', 'failed')),
  approval_status TEXT NOT NULL DEFAULT 'awaiting_review' CHECK (approval_status IN ('awaiting_review', 'approved', 'rejected')),
  admin_notes TEXT,
  reviewed_at TIMESTAMPTZ,
  pr_url TEXT,
  pr_number INTEGER,
  claude_output TEXT,
  error_message TEXT,
  github_run_id BIGINT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO projects (name, slug, github_owner, github_repo, description)
VALUES ('AI Data Engineering Portfolio', 'ai-data-portfolio', 'Chuekueh', 'ai_data_engineering_portfolio', 'AI-powered data engineering portfolio project')
ON CONFLICT (slug) DO NOTHING;
