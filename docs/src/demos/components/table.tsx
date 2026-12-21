"use client";

import { useState } from "react";
import { Button } from "@liquid-glass/registry/components/button";
import * as Badge from "@liquid-glass/registry/components/badge";
import * as Table from "@liquid-glass/registry/components/table";

export default function TableDemo() {
  const [activeOnly, setActiveOnly] = useState(false);
  return (
    <div className="grid w-full max-w-md justify-items-start gap-3">
      <Button
        size="sm"
        variant="outline"
        aria-pressed={activeOnly}
        onClick={() => setActiveOnly(!activeOnly)}
      >
        Active members only
      </Button>
      <Table.Table>
        <Table.TableCaption>Workspace team members</Table.TableCaption>
        <Table.TableHeader>
          <Table.TableRow>
            <Table.TableHead scope="col">Name</Table.TableHead>
            <Table.TableHead scope="col">Role</Table.TableHead>
            <Table.TableHead scope="col">Status</Table.TableHead>
          </Table.TableRow>
        </Table.TableHeader>
        <Table.TableBody>
          <Table.TableRow>
            <Table.TableCell>Min Nguyen</Table.TableCell>
            <Table.TableCell>Editor</Table.TableCell>
            <Table.TableCell>
              <Badge.Badge>Active</Badge.Badge>
            </Table.TableCell>
          </Table.TableRow>
          {!activeOnly && (
            <Table.TableRow>
              <Table.TableCell>Erin Turner</Table.TableCell>
              <Table.TableCell>Designer</Table.TableCell>
              <Table.TableCell>
                <Badge.Badge variant="outline">Invited</Badge.Badge>
              </Table.TableCell>
            </Table.TableRow>
          )}
        </Table.TableBody>
      </Table.Table>
    </div>
  );
}
