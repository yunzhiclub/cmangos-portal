create table config (id bigint not null auto_increment, create_time datetime(6), delete_at bigint not null, deleted bit, update_time datetime(6), description varchar(255), k varchar(255), v varchar(255), primary key (id)) engine=InnoDB;
create table role (id bigint not null auto_increment, create_time datetime(6), delete_at bigint not null, deleted bit, update_time datetime(6), be_system bit, k varchar(255) not null, name varchar(255), primary key (id)) engine=InnoDB;
create table user (id bigint not null auto_increment, create_time datetime(6), delete_at bigint not null, deleted bit, update_time datetime(6), name varchar(255), password varchar(255), state bit, username varchar(255), primary key (id)) engine=InnoDB;
create table user_roles (user_id bigint not null, role_id bigint not null) engine=InnoDB;
create table version (version varchar(255) not null, primary key (version)) engine=InnoDB;
alter table config add constraint UK_gew8s4wjrh0d4klryff9a8hep unique (k);
alter table role add constraint UK_30af8fcw0iita2em25ya6t8o3 unique (k);
alter table user_roles add constraint FKrhfovtciq1l558cw6udg0h0d3 foreign key (role_id) references role (id);
alter table user_roles add constraint FK55itppkw3i07do3h7qoclqd4k foreign key (user_id) references user (id);