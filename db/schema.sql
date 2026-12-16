CREATE TABLE customers (
  id BIGSERIAL PRIMARY KEY,
  full_name VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE,
  phone VARCHAR(15) NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE drivers (
  id BIGSERIAL PRIMARY KEY,
  full_name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  phone VARCHAR(15) NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  state VARCHAR(100) NOT NULL,
  city VARCHAR(100) NOT NULL,
  license_number VARCHAR(50) NOT NULL UNIQUE,
  license_doc_url TEXT NOT NULL,
  hourly_rate NUMERIC(10, 2) NOT NULL CHECK (hourly_rate > 0),
  is_verified BOOLEAN NOT NULL DEFAULT FALSE,
  is_available BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_drivers_discovery 
ON drivers (state, city, is_verified, is_available);

CREATE TABLE bookings (
  id BIGSERIAL PRIMARY KEY,
  customer_id BIGINT NOT NULL REFERENCES customers(id) ON DELETE RESTRICT,
  driver_id BIGINT NOT NULL REFERENCES drivers(id) ON DELETE RESTRICT,
  pickup_address TEXT NOT NULL,
  drop_address TEXT NOT NULL,
  scheduled_at TIMESTAMPTZ NOT NULL,
  duration_hours INT NOT NULL CHECK (duration_hours > 0),
  total_price	NUMERIC(10, 2)	NOT NULL CHECK (total_price > 0),
  status	VARCHAR(20)	NOT NULL DEFAULT 'pending'
  CHECK (status IN ('pending', 'accepted', 'in_progress', 'completed', 'cancelled')),
  created_at	TIMESTAMPTZ	DEFAULT NOW()
);

CREATE INDEX idx_bookings_customer_id ON bookings (customer_id);
CREATE INDEX idx_bookings_driver_id ON bookings (driver_id);