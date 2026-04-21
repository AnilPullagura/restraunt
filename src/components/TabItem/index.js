import './index.css'

const TabItem = props => {
  const {details, isActive, onsetTab} = props

  const {tabName, tabId} = details
  const activeTabClassName = isActive ? 'active-tab-btn' : ''
  const onset = () => {
    onsetTab(tabId)
  }

  return (
    <li className="tab-item">
      <button
        type="button"
        className={`tab-name ${activeTabClassName}`}
        onClick={onset}
      >
        {tabName}
      </button>
    </li>
  )
}
export default TabItem
