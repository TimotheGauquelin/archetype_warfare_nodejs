-- Codes secrets (Djinn) + médailles cachées

ALTER TABLE medal
    ADD COLUMN IF NOT EXISTS is_hidden BOOLEAN NOT NULL DEFAULT FALSE;

CREATE TABLE IF NOT EXISTS secret_code (
    id SERIAL PRIMARY KEY,
    code_normalized VARCHAR(120) NOT NULL UNIQUE,
    message_fr TEXT NOT NULL,
    message_en TEXT NOT NULL,
    medal_code VARCHAR(80) NOT NULL REFERENCES medal (code) ON DELETE RESTRICT,
    kind VARCHAR(20) NOT NULL DEFAULT 'secret',
    active BOOLEAN NOT NULL DEFAULT TRUE,
    starts_at TIMESTAMP NULL,
    ends_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS secret_code_attempt (
    id SERIAL PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES "user" (id) ON DELETE CASCADE,
    attempt_date DATE NOT NULL,
    success BOOLEAN NOT NULL DEFAULT FALSE,
    secret_code_id INT NULL REFERENCES secret_code (id) ON DELETE SET NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_secret_code_attempt_user_date
    ON secret_code_attempt (user_id, attempt_date);

INSERT INTO medal (code, category, title, description, is_contextual, threshold, sort_order, is_hidden)
VALUES (
    'SECRET_DJINN_573',
    'secret',
    'Appel de la Jinn',
    'Tu as trouvé le code et invoqué la Jinn.',
    FALSE,
    1,
    90,
    TRUE
)
ON CONFLICT (code) DO UPDATE
SET
    category = EXCLUDED.category,
    title = EXCLUDED.title,
    description = EXCLUDED.description,
    is_hidden = EXCLUDED.is_hidden,
    sort_order = EXCLUDED.sort_order,
    updated_at = CURRENT_TIMESTAMP;

INSERT INTO secret_code (code_normalized, message_fr, message_en, medal_code, active)
VALUES (
    '573',
    'Owh ! Alors tu étais au courant de ce vieux code Konami',
    'Oh! So you knew about that old Konami code',
    'SECRET_DJINN_573',
    TRUE
)
ON CONFLICT (code_normalized) DO UPDATE
SET
    message_fr = EXCLUDED.message_fr,
    message_en = EXCLUDED.message_en,
    medal_code = EXCLUDED.medal_code,
    active = EXCLUDED.active,
    updated_at = CURRENT_TIMESTAMP;
