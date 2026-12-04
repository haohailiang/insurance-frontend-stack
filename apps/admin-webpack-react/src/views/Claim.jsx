import { Button, Card, Form, Input, Upload } from 'antd'

export default function Claim() {
  return (
    <Card title="理赔报案" style={{ maxWidth: 720 }}>
      <Form layout="vertical">
        <Form.Item label="保单号" name="policyNo"><Input /></Form.Item>
        <Form.Item label="出险原因" name="reason"><Input.TextArea rows={3} /></Form.Item>
        <Form.Item label="材料上传">
          <Upload beforeUpload={() => false}><Button>选择图片</Button></Upload>
        </Form.Item>
        <Button type="primary" htmlType="submit">提交报案</Button>
      </Form>
    </Card>
  )
}
