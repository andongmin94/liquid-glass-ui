"use client";

import * as React from "react";
import * as Pagination from "../../components/liquid-glass/pagination";

export default function PaginationDemo() {
  const [page, setPage] = React.useState(1);
  return <div className="grid gap-3 text-center"><Pagination.Pagination><Pagination.PaginationContent>
    {[1, 2, 3].map(item => <Pagination.PaginationItem key={item}><Pagination.PaginationLink href={"#page-" + item} isActive={page === item} onClick={event => { event.preventDefault(); setPage(item); }}>{item}</Pagination.PaginationLink></Pagination.PaginationItem>)}
  </Pagination.PaginationContent></Pagination.Pagination><output className="text-sm">Page {page} of 3</output></div>;
}
