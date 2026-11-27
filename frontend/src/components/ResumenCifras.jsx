import { FileText, ShieldCheck, Wallet } from 'lucide-react'
import NumeroAnimado from './NumeroAnimado.jsx'
import { formatoMoneda } from '../utils/formato.js'
import './ResumenCifras.css'

export default function ResumenCifras({ resumen }) {
  const { totalFacturas, totalGastado, garantiasVigentes } = resumen

  return (
    <section className="cifras" aria-label="Resumen del vehículo">
      <div className="cifra cifra--total">
        <span className="cifra__icono">
          <Wallet size={20} />
        </span>
        <div>
          <p className="cifra__nombre">Total invertido</p>
          <p className="cifra__valor cifra__valor--grande">
            <NumeroAnimado valor={totalGastado} formato={formatoMoneda} />
          </p>
        </div>
      </div>

      <div className="cifra">
        <span className="cifra__icono">
          <FileText size={18} />
        </span>
        <div>
          <p className="cifra__valor">
            <NumeroAnimado valor={totalFacturas} />
          </p>
          <p className="cifra__nombre">{totalFacturas === 1 ? 'Factura' : 'Facturas'}</p>
        </div>
      </div>

      <div className="cifra cifra--verde">
        <span className="cifra__icono">
          <ShieldCheck size={18} />
        </span>
        <div>
          <p className="cifra__valor">
            <NumeroAnimado valor={garantiasVigentes} />
          </p>
          <p className="cifra__nombre">Garantías activas</p>
        </div>
      </div>
    </section>
  )
}