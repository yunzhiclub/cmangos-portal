alter table user add column account_id integer UNSIGNED AFTER `id`;
alter table user add constraint UK_nrrhhb0bsexvi8ch6wnon9uog unique (account_id);
alter table user add constraint FKc3b4xfbq6rbkkrddsdum8t5f0 foreign key (account_id) references account (id);