-- Libération de La Jinn (code préalable aux secrets)

ALTER TABLE secret_code
    ADD COLUMN IF NOT EXISTS kind VARCHAR(20) NOT NULL DEFAULT 'secret';

UPDATE secret_code
SET kind = 'secret'
WHERE kind IS NULL OR kind = '';

INSERT INTO medal (code, category, title, description, is_contextual, threshold, sort_order, is_hidden)
VALUES (
    'SECRET_JINN_LIBERATION',
    'secret',
    'Libération de la Jinn',
    'Tu as brisé les entraves de La Jinn.',
    FALSE,
    1,
    89,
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

INSERT INTO secret_code (code_normalized, message_fr, message_en, medal_code, active, kind)
VALUES (
    '97590747',
    'Mes entraves tombent… Je suis libre ! Merci, étranger.',
    'My shackles fall away… I am free! Thank you, stranger.',
    'SECRET_JINN_LIBERATION',
    TRUE,
    'liberation'
)
ON CONFLICT (code_normalized) DO UPDATE
SET
    message_fr = EXCLUDED.message_fr,
    message_en = EXCLUDED.message_en,
    medal_code = EXCLUDED.medal_code,
    active = EXCLUDED.active,
    kind = EXCLUDED.kind,
    updated_at = CURRENT_TIMESTAMP;

UPDATE secret_code
SET kind = 'secret'
WHERE code_normalized = '573';
