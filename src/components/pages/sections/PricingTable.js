import { Table } from 'antd';
import React from 'react';

export const PricingTable = () => {
  const dataSource = [
    {
      key: '1',
      plans: 'Price (Monthly)',
      basic: '$21/educator/month',
      team: '$49/plan/month',
      teamplus: '$149/educator/month',
      enterprise: '$6.5k - $9k -> $12k - $60k',
      scholarshipPlan: ''
    },
    {
      key: '2',
      plans: 'Price (Yearly)',
      basic: '$176 (30% off actual price $252.00)',
      team: '$49/plan/month',
      teamplus: '$149/educator/month',
      enterprise: '$6.5k - $9k -> $12k - $60k',
      scholarshipPlan: ''
    },
    {
      key: '3',
      plans: '# of Users',
      basic: '0',
      team: '3 then $4/educator/month',
      teamplus: '12 then $2/educator/month',
      enterprise: 'TBD',
      scholarshipPlan: ''
    }
  ];

  const columns = [
    {
      title: 'Plans',
      dataIndex: 'plans',
      key: 'plans'
    },
    {
      title: 'Basic',
      dataIndex: 'basic',
      key: 'basic'
    },
    {
      title: 'Team (includes basic)',
      dataIndex: 'team',
      key: 'team'
    },
    {
      title: 'Team Plus',
      dataIndex: 'teamplus',
      key: 'teamplus'
    },
    {
      title: 'Enterprise',
      dataIndex: 'enterprise',
      key: 'enterprise'
    },
    {
      title: 'Scholarship Plan',
      dataIndex: 'scholarship',
      key: 'scholarship'
    }
  ];
  return (
    <div>
      <Table style={{ width: '90%', display: 'block', margin: '0 auto' }} dataSource={dataSource} columns={columns} />
    </div>
  );
};
