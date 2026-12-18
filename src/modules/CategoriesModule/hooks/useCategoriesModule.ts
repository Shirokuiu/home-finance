import { nanoid } from '@reduxjs/toolkit';
import { getCategoryActivity } from 'src/modules/CategoriesModule/helpers';
import { useState } from 'react';
import { CATEGORY_GROUPS } from 'src/modules/CategoryFormModule/constants';
import { getCategoryCardProps, getCategoryDraft } from 'src/modules/CategoryFormModule/helpers';
import type { CategoryFormSession, CategoryValues } from 'src/modules/CategoryFormModule/types';
import { useAppDispatch, useAppSelector } from 'src/shared/hooks';
import { selectTransactions } from 'src/store/slices/transactionsSlice/selectors';
import { categoriesSlice } from 'src/store/slices/categoriesSlice/categoriesSlice';

export const useCategoriesModule = () => {
  const [session, setSession] = useState<CategoryFormSession>();
  const categories = useAppSelector((state) => state.categories);
  const transactions = useAppSelector(selectTransactions);
  const dispatch = useAppDispatch();
  const cardsWithActivity = getCategoryActivity({ categories, transactions });

  const openCreateForm = () => setSession({ id: nanoid(), mode: 'create' });
  const closeForm = () => setSession(undefined);
  const saveCategory = (values: CategoryValues) => {
    if (session?.mode === 'edit') {
      dispatch(categoriesSlice.actions.categoryUpdated({ id: session.category.id, values }));
    }

    if (session?.mode === 'create') {
      dispatch(categoriesSlice.actions.categoryCreated(values));
    }

    closeForm();
  };

  const groups = CATEGORY_GROUPS.map(({ type, title }) => ({
    type,
    title,
    cards: cardsWithActivity
      .filter((category) => category.values.type === type)
      .map((category) => ({
        ...getCategoryCardProps({ draft: getCategoryDraft(category.values), existing: category }),
        id: category.id,
        onEdit: () => setSession({ id: nanoid(), mode: 'edit', category }),
      })),
  }));

  return { groups, session, openCreateForm, closeForm, saveCategory };
};
