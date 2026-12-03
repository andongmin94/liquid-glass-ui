"use client";

import * as React from "react";
import * as Breadcrumb from "../../components/liquid-glass/breadcrumb";

export default function BreadcrumbDemo() {
  const [page, setPage] = React.useState("Report");
  return <Breadcrumb.Breadcrumb><Breadcrumb.BreadcrumbList>
    <Breadcrumb.BreadcrumbItem><Breadcrumb.BreadcrumbLink href="#workspace" onClick={event => { event.preventDefault(); setPage("Workspace"); }}>Workspace</Breadcrumb.BreadcrumbLink></Breadcrumb.BreadcrumbItem>
    <Breadcrumb.BreadcrumbSeparator />
    <Breadcrumb.BreadcrumbItem><Breadcrumb.BreadcrumbLink href="#reports" onClick={event => { event.preventDefault(); setPage("Reports"); }}>Reports</Breadcrumb.BreadcrumbLink></Breadcrumb.BreadcrumbItem>
    <Breadcrumb.BreadcrumbSeparator /><Breadcrumb.BreadcrumbItem><Breadcrumb.BreadcrumbPage>{page}</Breadcrumb.BreadcrumbPage></Breadcrumb.BreadcrumbItem>
  </Breadcrumb.BreadcrumbList></Breadcrumb.Breadcrumb>;
}
