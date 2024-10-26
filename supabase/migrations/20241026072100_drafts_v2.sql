drop table drafts;

alter table notes
  add column draft boolean default true;
