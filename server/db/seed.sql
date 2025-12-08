INSERT OR IGNORE INTO users (email, password, name, role) 
VALUES ('admin@idss.com', 'password123', 'Admin User', 'admin');

INSERT OR IGNORE INTO users (email, password, name, role) 
VALUES ('user@idss.com', 'password123', 'Regular User', 'user');

INSERT OR IGNORE INTO leads (name, email, phone, status, source) 
VALUES ('John Doe', 'john@example.com', '+38760000001', 'New', 'Direct');

INSERT OR IGNORE INTO leads (name, email, phone, status, source) 
VALUES ('Jane Smith', 'jane@example.com', '+38760000002', 'Contacted', 'Referral');

INSERT OR IGNORE INTO leads (name, email, phone, status, source) 
VALUES ('Bob Johnson', 'bob@example.com', '+38760000003', 'Converted', 'Campaign');

INSERT OR IGNORE INTO leads (name, email, phone, status, source) 
VALUES ('Alice Brown', 'alice@example.com', '+38760000004', 'New', 'Website');

INSERT OR IGNORE INTO leads (name, email, phone, status, source) 
VALUES ('Charlie Wilson', 'charlie@example.com', '+38760000005', 'Contacted', 'Direct');

INSERT OR IGNORE INTO campaigns (title, status, start_date, end_date, budget) 
VALUES ('Summer Campaign 2025', 'Active', '2025-06-01', '2025-08-31', 5000.00);

INSERT OR IGNORE INTO campaigns (title, status, start_date, end_date, budget) 
VALUES ('Winter Promotion', 'Active', '2025-12-01', '2026-01-31', 3000.00);

INSERT OR IGNORE INTO campaigns (title, status, start_date, end_date, budget) 
VALUES ('Flash Sale', 'Paused', '2025-01-15', '2025-01-30', 2000.00);
