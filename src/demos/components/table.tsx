"use client";

import * as Badge from "../../components/liquid-glass/badge";
import * as Table from "../../components/liquid-glass/table";

export default function TableDemo() {
  return <Table.Table><Table.TableCaption>Workspace team members</Table.TableCaption>
    <Table.TableHeader><Table.TableRow><Table.TableHead scope="col">Name</Table.TableHead><Table.TableHead scope="col">Role</Table.TableHead><Table.TableHead scope="col">Status</Table.TableHead></Table.TableRow></Table.TableHeader>
    <Table.TableBody><Table.TableRow><Table.TableCell>Min Nguyen</Table.TableCell><Table.TableCell>Editor</Table.TableCell><Table.TableCell><Badge.Badge>Active</Badge.Badge></Table.TableCell></Table.TableRow><Table.TableRow><Table.TableCell>Erin Turner</Table.TableCell><Table.TableCell>Designer</Table.TableCell><Table.TableCell><Badge.Badge variant="outline">Invited</Badge.Badge></Table.TableCell></Table.TableRow></Table.TableBody>
  </Table.Table>;
}
