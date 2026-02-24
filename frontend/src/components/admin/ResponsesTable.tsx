import { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card } from '@/components/ui/card';
import { ArrowUpDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { SurveyResponse } from '../../backend';

interface ResponsesTableProps {
  responses: SurveyResponse[];
  onSelectResponse: (response: SurveyResponse) => void;
}

type SortField = 'id' | 'name' | 'timestamp';
type SortDirection = 'asc' | 'desc';

export default function ResponsesTable({ responses, onSelectResponse }: ResponsesTableProps) {
  const [sortField, setSortField] = useState<SortField>('timestamp');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const sortedResponses = [...responses].sort((a, b) => {
    let comparison = 0;
    
    switch (sortField) {
      case 'id':
        comparison = Number(a.id) - Number(b.id);
        break;
      case 'name':
        comparison = a.userInfo.name.localeCompare(b.userInfo.name);
        break;
      case 'timestamp':
        comparison = Number(a.timestamp) - Number(b.timestamp);
        break;
    }
    
    return sortDirection === 'asc' ? comparison : -comparison;
  });

  const formatTimestamp = (timestamp: bigint) => {
    const date = new Date(Number(timestamp) / 1000000); // Convert nanoseconds to milliseconds
    return date.toLocaleString();
  };

  return (
    <Card>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-24">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleSort('id')}
                className="h-8 px-2 hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                ID
                <ArrowUpDown className="ml-2 h-4 w-4" />
              </Button>
            </TableHead>
            <TableHead>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleSort('name')}
                className="h-8 px-2 hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                Name
                <ArrowUpDown className="ml-2 h-4 w-4" />
              </Button>
            </TableHead>
            <TableHead>Designation</TableHead>
            <TableHead>Contact</TableHead>
            <TableHead>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleSort('timestamp')}
                className="h-8 px-2 hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                Submitted
                <ArrowUpDown className="ml-2 h-4 w-4" />
              </Button>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sortedResponses.map((response) => (
            <TableRow
              key={Number(response.id)}
              onClick={() => onSelectResponse(response)}
              className="cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-950/20 transition-colors"
            >
              <TableCell className="font-medium">#{Number(response.id)}</TableCell>
              <TableCell className="font-medium">{response.userInfo.name}</TableCell>
              <TableCell>{response.userInfo.designation}</TableCell>
              <TableCell>{response.userInfo.contactNumber}</TableCell>
              <TableCell className="text-sm text-gray-600 dark:text-gray-400">
                {formatTimestamp(response.timestamp)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  );
}
