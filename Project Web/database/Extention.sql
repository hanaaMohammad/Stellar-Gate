USE orbit_lab;

INSERT INTO users (username, email, password) VALUES
('Sara', 'sara@example.com', '$2y$12$7e0.qN.zCBSgSBt9d7GAGuITpytf1nwCBVgS435EkJzeOeqs0ZWyS'),
('Ahmad', 'ahmad@example.com', '$2y$12$s.eNfQpenuLLXzFUnsKIqejWrXUdNqgodUAH5b8SeXX2yGqpmgrAu'),
('Omar', 'omar@example.com', '$2y$12$S/HNQ5zE5MpNb41k0.VLbOGllnW/Y48hvciXqJkGb4J2fUoQoJtqu'),
('Noor', 'noor@example.com', '$2y$12$i3CmaBdDBeeVtVWB1Zt5IexuyYNKXbIkri6O.dF2f/bEJiBi9LsWu'),
('Lana', 'lana@example.com', '$2y$12$kVvVKb2uEEfX8PAkzjfBbeHzkxClC1HpU7GfyQuXJ5jg5eYbDIslS')
ON DUPLICATE KEY UPDATE password = VALUES(password);

//كلمة المرور لجميع الحسابات هي Test12345.