"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TodoCard } from "@/components/todo-card";
import { PaginationControls } from "@/components/pagination-controls";
import { InfiniteScrollTodos } from "@/components/infinite-scroll-todos";
import { EmptyState } from "@/components/empty-state";
import { mockTodos } from "@/lib/mock-data";
import { CreateTodoForm } from "@/components/create-todo-form";

const ITEMS_PER_PAGE = 3;

export default function Home() {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(mockTodos.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedTodos = mockTodos.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2">My Todos</h1>
        <p className="text-muted-foreground">
          Manage and track all your tasks in one place
        </p>
      </div>

      <CreateTodoForm />

      <Tabs defaultValue="pagination" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="pagination">Pagination</TabsTrigger>
          <TabsTrigger value="infinite">Infinite Scroll</TabsTrigger>
        </TabsList>

        <TabsContent value="pagination" className="mt-6">
          {mockTodos.length === 0 ? (
            <EmptyState />
          ) : (
            <>
              <div className="space-y-4">
                {paginatedTodos.map((todo) => (
                  <TodoCard key={todo.id} todo={todo} />
                ))}
              </div>
              <PaginationControls
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            </>
          )}
        </TabsContent>

        <TabsContent value="infinite" className="mt-6">
          {mockTodos.length === 0 ? (
            <EmptyState />
          ) : (
            <InfiniteScrollTodos todos={mockTodos} itemsPerPage={5} />
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
