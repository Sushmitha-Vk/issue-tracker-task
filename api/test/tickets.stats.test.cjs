const assert = require('node:assert/strict');
const { test } = require('node:test');
const { TicketsService } = require('../dist/tickets/tickets.service');

function createRepository(total, groupedRows) {
  return {
    count: async () => total,
    createQueryBuilder() {
      const rows = groupedRows.shift();
      const queryBuilder = {
        select() {
          return this;
        },
        addSelect() {
          return this;
        },
        groupBy() {
          return this;
        },
        async getRawMany() {
          return rows;
        },
      };

      return queryBuilder;
    },
  };
}

test('stats returns numeric counts and keeps zero-count buckets', async () => {
  const service = new TicketsService(
    createRepository(4, [
      [
        { status: 'open', count: '2' },
        { status: 'done', count: '2' },
      ],
      [
        { priority: 'low', count: '1' },
        { priority: 'high', count: '3' },
      ],
    ]),
  );

  assert.deepEqual(await service.stats(), {
    total: 4,
    byStatus: {
      open: 2,
      in_progress: 0,
      done: 2,
    },
    byPriority: {
      low: 1,
      medium: 0,
      high: 3,
    },
  });
});

test('stats returns every bucket as zero when there are no tickets', async () => {
  const service = new TicketsService(createRepository(0, [[], []]));

  assert.deepEqual(await service.stats(), {
    total: 0,
    byStatus: {
      open: 0,
      in_progress: 0,
      done: 0,
    },
    byPriority: {
      low: 0,
      medium: 0,
      high: 0,
    },
  });
});
