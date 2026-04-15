import React, { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import BreadcrumbStyles from './Breadcrumb.module.scss'
import { BreadcrumbProps, BreadcrumbsProps } from 'shared-types';
import { UserContext } from '../../../providers';



export const Breadcrumb = ({ crumbs }: BreadcrumbProps) => {
  
  // Don't render a single breadcrumb.
  if (crumbs.length < 1) {
    return null;
  }

  return (
    <div className={`${BreadcrumbStyles.breadcrumbs_container}`}>
      {/* Link back to any previous steps of the breadcrumb. */}
      {crumbs.map(({ menu, url, moduleName }, key) =>
        key + 1 === crumbs.length ? (
          <span key={key} className={BreadcrumbStyles.bold}>
            { menu === '-' ? moduleName : menu }
          </span>
        ) : (
          <React.Fragment key={key}>
            <Link className={BreadcrumbStyles.path_item} to={url}>
              { menu === '-' ? moduleName : menu }
            </Link>
            <i className={`pi pi-chevron-right ${BreadcrumbStyles.p_breadcrumb_chevron}`}></i>
          </React.Fragment>
        )
      )}
    </div>
  );
}

export const Breadcrumbs = (props: BreadcrumbsProps) => {
  const { className } = props;
  const {
      userData
  } = useContext(UserContext)
  
  const location = useLocation();
  const pathSegments = location.pathname.split("/").filter(Boolean);
  const crumbs = pathSegments.reduce((acc, segment, index) => {
      const url = "/" + pathSegments.slice(0, index + 1).join("/");
      const route = userData?.resources.find((r) => r.url === url);
      if (route && route?.url !== '/portal') acc.push(route);
      return acc;
  }, []);

  return (
    <div className={className}>
        <Breadcrumb 
          crumbs={crumbs} />
    </div>
  );
}