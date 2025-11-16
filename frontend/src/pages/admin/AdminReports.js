import React, { useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import axios from 'axios';
import { Download, Calendar } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = \`\${BACKEND_URL}/api\`;

const AdminReports = () => {
  const [loading, setLoading] = useState(false);
  const [dateRange, setDateRange] = useState({
    start: '',
    end: ''
  });

  const downloadReport = async (type) => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const params = new URLSearchParams();
      if (dateRange.start) params.append('start_date', dateRange.start);
      if (dateRange.end) params.append('end_date', dateRange.end);
      
      const response = await axios.get(\`\${API}/admin/reports/\${type}?\${params}\`, {
        headers: { Authorization: \`Bearer \${token}\` },
        responseType: 'blob'
      });
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', \`relatorio_\${type}.csv\`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      
      toast.success('Relatório baixado com sucesso!');
    } catch (error) {
      console.error('Erro ao baixar relatório:', error);
      toast.error('Erro ao baixar relatório');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout>
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Relatórios</h1>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Filtros de Data</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="start">Data Inicial</Label>
                <Input
                  id="start"
                  type="date"
                  value={dateRange.start}
                  onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="end">Data Final</Label>
                <Input
                  id="end"
                  type="date"
                  value={dateRange.end}
                  onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Relatório de Animais</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4 text-sm">
                Exporta todos os animais cadastrados com suas informações básicas.
              </p>
              <Button
                onClick={() => downloadReport('animals')}
                disabled={loading}
                className="w-full bg-[#F5B800] hover:bg-[#d9a300]"
              >
                <Download size={16} className="mr-2" />
                Baixar Relatório
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Relatório de Vacinas</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4 text-sm">
                Exporta todos os registros de vacinação dos animais.
              </p>
              <Button
                onClick={() => downloadReport('vaccines')}
                disabled={loading}
                className="w-full bg-[#F5B800] hover:bg-[#d9a300]"
              >
                <Download size={16} className="mr-2" />
                Baixar Relatório
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Relatório de Doações</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4 text-sm">
                Exporta todas as doações registradas no período.
              </p>
              <Button
                onClick={() => downloadReport('donations')}
                disabled={loading}
                className="w-full bg-[#F5B800] hover:bg-[#d9a300]"
              >
                <Download size={16} className="mr-2" />
                Baixar Relatório
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminReports;
