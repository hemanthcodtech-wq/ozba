import { Fragment, useEffect, useRef } from 'react'
import { useLanguage } from '../i18n.jsx'

// Content of the three "Read More" popups: a lead paragraph, then optional
// headed lists of roles or equipment.
export const DIALOGS = {
  d1: {
    title: 'Technical Manpower',
    lead: 'We supply experienced and technically competent personnel across all categories.',
    groups: [
      {
        heading: 'Management and QA/QC',
        items: [
          'Construction Manager',
          'Project Manager',
          'Planning Engineer',
          'QA/QC Manager',
          'QC Supervisor',
          'Quantity Surveyor',
          'Document Controller',
          'NDT Coordinator and Inspector',
          'Civil, Mechanical, Electrical, Piping and Welding QC Inspectors'
        ]
      },
      {
        heading: 'Engineers and HSE',
        items: [
          'Civil Engineer',
          'Mechanical Engineer',
          'Electrical Engineer',
          'Instrument Engineer',
          'Commissioning Engineer',
          'HSE Manager',
          'Safety Officer and Supervisor',
          'Work Permit Receiver (Aramco certified)'
        ]
      },
      {
        heading: 'Supervisors and foremen',
        items: [
          'Civil, Mechanical and Piping Supervisors',
          'Electrical and Instrument Supervisors',
          'Welding Supervisor',
          'Foremen for all trades'
        ]
      },
      {
        heading: 'Skilled trades',
        items: [
          'Welder 2G to 6G',
          'Pipe Fitter and Fabricator',
          'Electrician',
          'Instrument Technician',
          'Millwright',
          'Scaffolder',
          'Rigger Level I, II, III (Aramco and TUV certified)',
          'Carpenter, Mason, Rebar Worker',
          'Painter and Sandblaster'
        ]
      },
      {
        heading: 'Operators and drivers',
        items: [
          'Crane Operator',
          'Boom Truck Operator',
          'Side Boom Operator',
          'Forklift Operator',
          'Bobcat Operator',
          'Heavy Duty Driver'
        ]
      }
    ]
  },
  d2: {
    title: 'Equipment Rentals',
    lead: 'Rent well-maintained equipment backed by a dedicated customer service team.',
    groups: [
      {
        heading: 'Lifting',
        items: [
          'Cranes, with or without operator',
          'Side boom',
          'Forklift, with or without operator',
          'Manlift'
        ]
      },
      {
        heading: 'Earthmoving',
        items: ['Loader and backhoe loader', 'Excavator', 'Dozer and grader', 'Bobcat', 'Compactors']
      },
      {
        heading: 'Trucks and transport',
        items: [
          'Dump truck and trailer dump truck',
          'Prime movers',
          'Water tanker',
          'Fuel tanker',
          'Transit mixer',
          'Bus'
        ]
      },
      {
        heading: 'Power and tools',
        items: ['Generator', 'Air compressor', 'Welding machine']
      }
    ]
  },
  d3: {
    title: 'Civil & Mechanical Contracting',
    lead: 'Subcontract packages managed by our own supervisors. Edit this list to match the work your company performs.',
    groups: [
      {
        items: [
          'Civil works and foundations',
          'Structural steel fabrication and erection',
          'Piping fabrication and installation',
          'Mechanical installation',
          'Painting and coating',
          'Maintenance and shutdown support'
        ]
      }
    ]
  }
}

export default function ServiceDialog({ id, open, onClose }) {
  const { t } = useLanguage()
  const ref = useRef(null)
  const { title, lead, groups } = DIALOGS[id]

  useEffect(() => {
    const dialog = ref.current
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  useEffect(() => {
    const dialog = ref.current
    // keeps React in step when the dialog is dismissed with Esc
    const onNativeClose = () => onClose()
    dialog.addEventListener('close', onNativeClose)
    return () => dialog.removeEventListener('close', onNativeClose)
  }, [onClose])

  return (
    <dialog
      ref={ref}
      id={id}
      onClick={(e) => {
        if (e.target === ref.current || e.target.hasAttribute('data-close')) onClose()
      }}
    >
      <div className="dh">
        <h4>{t(title)}</h4>
        <button type="button" data-close="" aria-label={t('Close')} onClick={onClose}>
          ×
        </button>
      </div>
      <div className="db">
        <p>{t(lead)}</p>
        {groups.map((group, index) => (
          <Fragment key={group.heading || index}>
            {group.heading && <h5>{t(group.heading)}</h5>}
            <ul>
              {group.items.map((item) => (
                <li key={item}>{t(item)}</li>
              ))}
            </ul>
          </Fragment>
        ))}
      </div>
    </dialog>
  )
}
