CREATE DATABASE "Motor-Renting"
    WITH
    OWNER = postgres
    ENCODING = 'UTF8'
    LC_COLLATE = 'en_US.UTF-8'
    LC_CTYPE = 'en_US.UTF-8'
    LOCALE_PROVIDER = 'libc'
    TABLESPACE = pg_default
    CONNECTION LIMIT = -1
    IS_TEMPLATE = False;

CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE EXTENSION IF NOT EXISTS btree_gist;

CREATE TYPE role_enum AS ENUM ('ADMIN','STAFF');
CREATE TYPE license_type_enum AS ENUM ('A1', 'A');
CREATE TYPE resource_status_enum AS ENUM ('IN USE','MAINTAIN','NOT IN USE');

CREATE TABLE employees (
	id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	full_name varchar(100) NOT NULL,
	email varchar(100) NOT NULL UNIQUE,
	role role_enum NOT NULL,
	password_hash text NOT NULL,
	is_active boolean NOT NULL DEFAULT true,
	created_at timestamptz NOT NULL DEFAULT now(),
	updated_at timestamptz NOT NULL DEFAULT now()
)

CREATE TABLE fields (
	id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	field_name varchar(30) NOT NULL,
	field_type license_type_enum NOT NULL,
	status resource_status_enum NOT NULL DEFAULT 'NOT IN USE',
	capacity int NOT NULL CHECK (capacity > 0 AND capacity <= 5),
	created_at timestamptz NOT NULL DEFAULT now(),
	updated_at timestamptz NOT NULL DEFAULT now()
)

CREATE TABLE motors (
	id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	motor_name varchar(30) NOT NULL,
	motor_license varchar(30) NOT NULL UNIQUE,
	motor_type license_type_enum NOT NULL,
	status resource_status_enum NOT NULL DEFAULT 'NOT IN USE',
	created_at timestamptz NOT NULL DEFAULT now(),
	updated_at timestamptz NOT NULL DEFAULT now()
)

CREATE TABLE sessions (
	id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    motor_id uuid NOT NULL REFERENCES motors(id) ON DELETE RESTRICT,
    field_id uuid NOT NULL REFERENCES fields(id) ON DELETE RESTRICT,
    employee_id uuid NOT NULL REFERENCES employees(id) ON DELETE RESTRICT,
    start_time timestamptz NOT NULL,
    end_time timestamptz NOT NULL,
    created_at timestamptz NOT NULL DEFAULT now(),
	CONSTRAINT chk_sessions_time_range CHECK (end_time > start_time),
	CONSTRAINT excl_motor_no_overlap
	EXCLUDE USING gist (
            motor_id WITH =,
            tstzrange(start_time, end_time, '[)') WITH &&
        )
)

CREATE INDEX idx_sessions_field_time
    ON sessions USING gist (field_id, tstzrange(start_time, end_time, '[)'));

CREATE INDEX idx_sessions_employee_id ON sessions(employee_id);
CREATE INDEX idx_sessions_start_time ON sessions(start_time);


CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_employees_updated_at
    BEFORE UPDATE ON employees
    FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TRIGGER trg_fields_updated_at
    BEFORE UPDATE ON fields
    FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TRIGGER trg_motors_updated_at
    BEFORE UPDATE ON motors
    FOR EACH ROW EXECUTE FUNCTION set_updated_at();
