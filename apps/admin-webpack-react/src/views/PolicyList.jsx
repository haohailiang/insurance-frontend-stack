import { Button, Card, Input, Space } from 'antd'
import { useEffect, useState } from 'react'
import { fetchPolicies } from '../api'
import HasPermission from '../components/HasPermission'
import ProTable from '../components/ProTable'

const columns = [
  { prop: 'policyNo', label: '保单号', width: 180 },
  { prop: 'holder', label: '投保人', width: 140 },
  { prop: 'product', label: '产品', width: 220 },
  { prop: 'premium', label: '保费', width: 140 },
  { prop: 'status', label: '状态', width: 120 },
  { prop: 'effectiveDate', label: '生效日期', width: 160 }
]

export default function PolicyList() {
  const [keyword, setKeyword] = useState('')
  const [rows, setRows] = useState([])

  useEffect(() => {
    let active = true
    fetchPolicies(keyword).then((data) => active && setRows(data))
    return () => {
      active = false
    }
  }, [keyword])

  return (
    <Card title="保单列表 · 10 万行虚拟滚动" extra={
      <Space>
        <Input.Search allowClear value={keyword} onChange={(e) => setKeyword(e.target.value)} style={{ width: 260 }} />
        <HasPermission code="policy:export"><Button type="primary">导出</Button></HasPermission>
      </Space>
    }>
      <ProTable columns={columns} rows={rows} />
    </Card>
  )
}
