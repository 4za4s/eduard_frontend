import { Form, Formik } from 'formik';
import { mapGenerationSettings } from '../../common/types';
import { initialState } from '../../store/eduardSlice';
import { Menu, MenuItem, Sidebar, SubMenu } from 'react-pro-sidebar';
import { FiChevronsLeft, FiChevronsRight } from 'react-icons/fi/';
import React from 'react';

export interface IEduardSideBarProp {
    defaultSettings?: mapGenerationSettings;
    onSubmit: any;
}

export const EduardSideBar: React.FC<IEduardSideBarProp> = ({
    defaultSettings = initialState.defaultSettings,
    onSubmit
}: IEduardSideBarProp): React.JSX.Element => {
    const [collapsed, setCollapsed] = React.useState(true);

    const handleCollapsedChange = () => {
        setCollapsed(!collapsed);
    };

    return (
        <Sidebar collapsed={collapsed} rtl onBackdropClick={() => {}}>
            <Menu>
                {collapsed ? (
                    <MenuItem
                        onClick={handleCollapsedChange}
                        icon={<FiChevronsRight />}
                    />
                ) : (
                    <MenuItem
                        onClick={handleCollapsedChange}
                        icon={<FiChevronsLeft />}
                    >
                        <img src="./eduardicon.png" width="20" height="20" />
                    </MenuItem>
                )}
            </Menu>

            <Menu>
                <Formik initialValues={defaultSettings} onSubmit={onSubmit}>
                    <Form>
                        <SubMenu label="Illumination"></SubMenu>
                        <SubMenu label="Generalization"></SubMenu>
                        <SubMenu label="Aerial Perspective"></SubMenu>
                        <SubMenu label="Contrast"></SubMenu>
                        <SubMenu label="Terrain Type"></SubMenu>
                        <SubMenu label="Flat Area Details"></SubMenu>
                    </Form>
                </Formik>
            </Menu>
        </Sidebar>
    );
};
