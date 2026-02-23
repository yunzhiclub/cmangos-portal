alter table user add column account_id int(11) UNSIGNED AFTER `id`;
alter table user add constraint UK_nrrhhb0bsexvi8ch6wnon9uog unique (account_id);