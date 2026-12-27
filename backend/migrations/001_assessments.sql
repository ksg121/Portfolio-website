CREATE TABLE IF NOT EXISTS assessment_sessions (
    id uuid PRIMARY KEY,
    created_at timestamptz NOT NULL DEFAULT now(),
    result jsonb
);
CREATE TABLE IF NOT EXISTS assessment_questions (
    session_id uuid NOT NULL REFERENCES assessment_sessions(id) ON DELETE CASCADE,
    id uuid NOT NULL,
    position integer NOT NULL,
    question jsonb NOT NULL,
    PRIMARY KEY (session_id, id)
);
CREATE TABLE IF NOT EXISTS assessment_answers (
    session_id uuid NOT NULL,
    question_id uuid NOT NULL,
    answer text NOT NULL,
    correct boolean NOT NULL,
    PRIMARY KEY (session_id, question_id),
    FOREIGN KEY (session_id, question_id) REFERENCES assessment_questions(session_id, id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS assessment_sessions_created_at_idx ON assessment_sessions(created_at);
